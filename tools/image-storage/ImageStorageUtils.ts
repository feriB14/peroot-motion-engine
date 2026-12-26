import path from "node:path";

import {
  StoredImageFormat,
  ImageStorageConfig,
} from "./ImageStorageTypes";

export const sanitizeFileName = (name: string): string => {
  return name
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
};

export const getImageExtension = (
  format: StoredImageFormat,
): string => {
  return format === "jpeg" ? "jpg" : format;
};

export const getImageMimeType = (
  format: StoredImageFormat,
): string => {
  switch (format) {
    case "jpeg":
      return "image/jpeg";
    case "webp":
      return "image/webp";
    default:
      return "image/png";
  }
};

export const validateImageFormat = (
  format: StoredImageFormat,
  config: ImageStorageConfig,
): boolean => {
  return config.allowedFormats.includes(format);
};

export const resolvePublicPath = (
  fileName: string,
  publicDirectory: string,
): string => {
  return path.posix.join(
    publicDirectory.replace(/\\/g, "/"),
    fileName,
  );
};
