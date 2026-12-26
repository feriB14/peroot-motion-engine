import path from "node:path";

import type {
  AssetFileEntry
} from "../asset-scanner/AssetScannerTypes";

import type {
  AssetSyncAction,
  AssetSyncEvent
} from "./AssetSyncTypes";

export function createSyncEvent(
  action: AssetSyncAction,
  filePath: string,
  message?: string
): AssetSyncEvent {
  return {
    action,
    path: filePath,
    timestamp: new Date().toISOString(),
    message
  };
}

export function isSupportedAsset(
  file: AssetFileEntry,
  extensions?: string[]
): boolean {
  if (!extensions?.length) {
    return file.mediaType !== "unknown";
  }

  const normalized = extensions.map(
    extension => extension.startsWith(".")
      ? extension.toLowerCase()
      : `.${extension.toLowerCase()}`
  );

  return normalized.includes(
    file.extension.toLowerCase()
  );
}

export function createAssetId(
  file: AssetFileEntry
): string {
  const normalized = file.relativePath
    .replace(/\\/g, "/")
    .toLowerCase();

  return `asset_${Buffer.from(normalized)
    .toString("hex")
    .slice(0, 32)}`;
}

export function getRelativeAssetPath(
  root: string,
  absolutePath: string
): string {
  return path.relative(root, absolutePath)
    .split(path.sep)
    .join("/");
}
