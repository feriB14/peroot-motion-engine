import {
  ImageDownloadRequest,
  StoredImage,
} from "./ImageStorageTypes";

import {
  sanitizeFileName,
  getImageExtension,
} from "./ImageStorageUtils";

import {
  DEFAULT_IMAGE_STORAGE_CONFIG,
} from "./ImageStorageConfig";

import {
  mkdir,
  writeFile,
  stat,
  access,
} from "node:fs/promises";

import path from "node:path";
import { randomUUID } from "node:crypto";

const MIME_FORMATS: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpeg",
  "image/webp": "webp",
};

export const downloadImage = async (
  request: ImageDownloadRequest,
): Promise<StoredImage> => {
  const timeoutMs =
    request.timeoutMs ??
    DEFAULT_IMAGE_STORAGE_CONFIG.timeoutMs;

  const controller = new AbortController();

  const timeout = setTimeout(
    () => controller.abort(),
    timeoutMs,
  );

  try {
    const response = await fetch(request.url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        `Image download failed: HTTP ${response.status}`,
      );
    }

    const mimeType = response.headers
      .get("content-type")
      ?.split(";")[0]
      .trim()
      .toLowerCase();

    if (!mimeType || !MIME_FORMATS[mimeType]) {
      throw new Error(
        `Unsupported image content type: ${mimeType ?? "unknown"}`,
      );
    }

    const detectedFormat = MIME_FORMATS[mimeType];

    if (
      request.format &&
      request.format !== detectedFormat
    ) {
      throw new Error(
        "Requested format does not match downloaded image format",
      );
    }

    const maxSize =
      DEFAULT_IMAGE_STORAGE_CONFIG.maxFileSizeBytes;

    const contentLength = Number(
      response.headers.get("content-length") ?? 0,
    );

    if (contentLength > maxSize) {
      throw new Error("Image exceeds maximum file size");
    }

    const buffer = Buffer.from(
      await response.arrayBuffer(),
    );

    if (buffer.length === 0 || buffer.length > maxSize) {
      throw new Error("Invalid image size");
    }

    const format = detectedFormat as
      "png" | "jpeg" | "webp";

    const extension = getImageExtension(format);

    const safeName = sanitizeFileName(
      path.parse(request.fileName).name,
    );

    if (!safeName) {
      throw new Error("Invalid image file name");
    }

    const outputDirectory = path.resolve(
      request.outputDirectory,
    );

    await mkdir(outputDirectory, {
      recursive: true,
    });

    const fileName = `${safeName}.${extension}`;

    const filePath = path.resolve(
      outputDirectory,
      fileName,
    );

    if (!filePath.startsWith(outputDirectory + path.sep)) {
      throw new Error("Invalid image output path");
    }

    if (!request.overwrite) {
      try {
        await access(filePath);
        throw new Error(
          `File already exists: ${fileName}`,
        );
      } catch (error) {
        if (
          error instanceof Error &&
          error.message.startsWith("File already exists")
        ) {
          throw error;
        }
      }
    }

    await writeFile(filePath, buffer, {
      flag: request.overwrite ? "w" : "wx",
    });

    const fileStats = await stat(filePath);

    return {
      id: randomUUID(),
      fileName,
      filePath,
      publicPath: `/images/generated/${fileName}`,
      format,
      sizeBytes: fileStats.size,
      createdAt: new Date().toISOString(),
    };
  } finally {
    clearTimeout(timeout);
  }
};
