import path from "node:path";

import type {
  AssetChangeEvent,
  AssetChangeType
} from "./AssetWatcherTypes";

export function normalizeWatchedPath(
  value: string
): string {
  return path.resolve(value);
}

export function createAssetChangeEvent(
  type: AssetChangeType,
  filePath: string
): AssetChangeEvent {
  return {
    type,
    path: path.resolve(filePath),
    timestamp: new Date().toISOString()
  };
}

export function isSupportedChange(
  type: string
): type is AssetChangeType {
  return [
    "add",
    "change",
    "unlink",
    "addDir",
    "unlinkDir"
  ].includes(type);
}
