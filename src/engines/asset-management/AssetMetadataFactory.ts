import type {
  AssetFileInput,
  ManagedAssetMetadata,
} from "./AssetManagementTypes";
import {
  detectAssetType,
  getAssetExtension,
} from "./AssetImportValidator";

export function createAssetMetadata(
  file: AssetFileInput,
  options: {
    id?: string;
    checksum?: string;
    tags?: string[];
  } = {}
): ManagedAssetMetadata {
  const now = Date.now();

  return {
    id: options.id ?? createAssetId(),
    name: file.name,
    type: detectAssetType(file),
    mimeType: file.type || "application/octet-stream",
    extension: getAssetExtension(file.name),
    sizeBytes: file.size,
    lastModified: file.lastModified,
    checksum: options.checksum,
    status: "pending",
    createdAt: now,
    updatedAt: now,
    tags: options.tags ?? [],
  };
}

function createAssetId(): string {
  return `asset_${Date.now().toString(36)}_${globalThis.crypto.randomUUID().replace(/-/g, '')
    .slice(2, 10)}`;
}
