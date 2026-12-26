import fs from "node:fs/promises";
import path from "node:path";

import type {
  AssetFileEntry
} from "../asset-scanner/AssetScannerTypes";

import type {
  AssetCatalogEngine
} from "../../src/engines/asset-catalog/AssetCatalogEngine";
import type { AssetMetadata } from "../../src/engines/asset-catalog/AssetCatalogTypes";

import type {
  AssetSyncConfig,
  AssetSyncEvent,
  AssetSyncInput,
  AssetSyncResult
} from "./AssetSyncTypes";

import {
  createSyncEvent,
  createAssetId,
  isSupportedAsset,
  getRelativeAssetPath
} from "./AssetSyncUtils";

export class AssetSyncEngine {
  private config: AssetSyncConfig;
  private catalog: AssetCatalogEngine;

  constructor(
    config: AssetSyncConfig,
    catalog: AssetCatalogEngine
  ) {
    this.config = config;
    this.catalog = catalog;
  }

  private createEntry(
    file: AssetFileEntry
  ): AssetMetadata {
    const id = createAssetId(file);

    return {
      id,
      name: file.filename,
      filename: file.filename,
      path: getRelativeAssetPath(
        this.config.rootDirectory,
        file.absolutePath
      ),
      category: ("other") as AssetMetadata["category"],
      mediaType: file.mediaType === "unknown" ? "other" : file.mediaType,
      format: file.extension.replace(".", ""),
      sizeBytes: file.sizeBytes,
      tags: [],
      description: `Imported from ${file.relativePath}`,
      createdAt: new Date(file.modifiedAt).getTime(),
      updatedAt: Date.now()
    };
  }

  async process(
    input: AssetSyncInput
  ): Promise<AssetSyncEvent> {
    const absolutePath = path.resolve(input.path);
    const root = path.resolve(
      this.config.rootDirectory
    );

    const relative = path.relative(
      root,
      absolutePath
    );

    if (
      relative === "" ||
      relative.startsWith("..") ||
      path.isAbsolute(relative)
    ) {
      return createSyncEvent(
        "ignored",
        absolutePath,
        "File berada di luar direktori aset."
      );
    }

    if (
      input.type === "unlink" ||
      input.type === "unlinkDir"
    ) {
      if (
        !this.config.removeMissing ||
        input.type !== "unlink"
      ) {
        return createSyncEvent(
          "ignored",
          absolutePath,
          "Penghapusan tidak diaktifkan."
        );
      }

      const relativePath = getRelativeAssetPath(
        root,
        absolutePath
      );

      const id = createAssetId({
        relativePath
      } as AssetFileEntry);

      this.catalog.remove(id);

      return createSyncEvent(
        "removed",
        absolutePath
      );
    }

    if (
      input.type !== "add" &&
      input.type !== "change"
    ) {
      return createSyncEvent(
        "ignored",
        absolutePath,
        "Jenis perubahan tidak memerlukan sinkronisasi katalog."
      );
    }

    if (!this.config.autoRegister) {
      return createSyncEvent(
        "ignored",
        absolutePath,
        "Auto-register sedang dinonaktifkan."
      );
    }

    try {
      const stats = await fs.stat(absolutePath);

      if (!stats.isFile()) {
        return createSyncEvent(
          "ignored",
          absolutePath,
          "Bukan file biasa."
        );
      }

      const filename = path.basename(absolutePath);
      const extension = path.extname(filename).toLowerCase();

      const mediaType =
        extension.match(/\.(png|jpg|jpeg|webp|gif|svg)$/)
          ? "image"
          : extension.match(/\.(mp3|wav|aac|ogg|m4a|flac)$/)
            ? "audio"
            : extension.match(/\.(mp4|mov|mkv|webm|avi)$/)
              ? "video"
              : "unknown";

      const file: AssetFileEntry = {
        absolutePath,
        relativePath: getRelativeAssetPath(
          root,
          absolutePath
        ),
        filename,
        extension,
        mediaType,
        sizeBytes: stats.size,
        modifiedAt: stats.mtime.toISOString()
      };

      if (
        !isSupportedAsset(
          file,
          this.config.supportedExtensions
        )
      ) {
        return createSyncEvent(
          "ignored",
          absolutePath,
          "Format file tidak didukung."
        );
      }

      const id = createAssetId(file);
      const exists = this.catalog.get(id);

      this.catalog.add(this.createEntry(file));

      return createSyncEvent(
        exists ? "updated" : "registered",
        absolutePath
      );
    } catch (error) {
      return createSyncEvent(
        "failed",
        absolutePath,
        error instanceof Error
          ? error.message
          : String(error)
      );
    }
  }

  async processBatch(
    inputs: AssetSyncInput[]
  ): Promise<AssetSyncResult> {
    const events: AssetSyncEvent[] = [];

    for (const input of inputs) {
      events.push(await this.process(input));
    }

    return {
      processed: events.length,
      registered: events.filter(
        event => event.action === "registered"
      ).length,
      updated: events.filter(
        event => event.action === "updated"
      ).length,
      removed: events.filter(
        event => event.action === "removed"
      ).length,
      ignored: events.filter(
        event => event.action === "ignored"
      ).length,
      failed: events.filter(
        event => event.action === "failed"
      ).length,
      events
    };
  }
}
