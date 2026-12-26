import type { AssetChangeType } from "../asset-watcher/AssetWatcherTypes";

export type AssetSyncAction =
  | "registered"
  | "updated"
  | "removed"
  | "ignored"
  | "failed";

export interface AssetSyncEvent {
  action: AssetSyncAction;
  path: string;
  timestamp: string;
  message?: string;
}

export interface AssetSyncConfig {
  rootDirectory: string;
  autoRegister: boolean;
  removeMissing: boolean;
  supportedExtensions?: string[];
}

export interface AssetSyncResult {
  processed: number;
  registered: number;
  updated: number;
  removed: number;
  ignored: number;
  failed: number;
  events: AssetSyncEvent[];
}

export interface AssetSyncInput {
  type: AssetChangeType;
  path: string;
}
