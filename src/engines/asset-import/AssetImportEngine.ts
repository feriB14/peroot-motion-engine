import type {AssetCatalogEngine} from "../asset-catalog/AssetCatalogEngine";
import type {
  AssetImportBatchResult,
  AssetImportRequest,
  AssetImportResult,
} from "./AssetImportTypes";

import {
  createAssetName,
  createImportAssetId,
  detectAssetType,
  getFilenameFromPath,
} from "./AssetImportUtils";

export class AssetImportEngine {
  constructor(private catalog: AssetCatalogEngine) {}

  import(request: AssetImportRequest): AssetImportResult {
    if (!request.path.trim()) {
      return {
        success: false,
        error: "Asset path is required.",
      };
    }

    const filename =
      request.filename || getFilenameFromPath(request.path);

    const detected = detectAssetType(filename);

    if (!detected) {
      return {
        success: false,
        error: `Unsupported asset extension: ${filename}`,
      };
    }

    const id = createImportAssetId(filename, request.path);

    if (this.catalog.get(id)) {
      return {
        success: true,
        asset: this.catalog.get(id),
        skipped: true,
      };
    }

    const now = Date.now();

    const asset = this.catalog.add({
      id,
      name: request.name || createAssetName(filename),
      filename,
      path: request.path,
      category: request.category || detected.category,
      mediaType: detected.mediaType,
      format: detected.format,
      mimeType: detected.mimeType,
      width: request.width,
      height: request.height,
      sizeBytes: request.sizeBytes,
      tags: request.tags || [],
      description: request.description,
      source: request.source || "import",
      createdAt: now,
      updatedAt: now,
    });

    return {
      success: true,
      asset,
    };
  }

  importBatch(
    requests: AssetImportRequest[],
  ): AssetImportBatchResult {
    const results = requests.map((request) => this.import(request));

    return {
      total: requests.length,
      imported: results.filter(
        (result) => result.success && !result.skipped,
      ).length,
      skipped: results.filter((result) => result.skipped).length,
      failed: results.filter((result) => !result.success).length,
      results,
    };
  }
}
