import type {
  AssetScannerConfig,
  AssetScanResult
} from "../asset-scanner/AssetScannerTypes";

import type {
  AssetWatcherConfig
} from "../asset-watcher/AssetWatcherTypes";

import type {
  AssetSyncConfig,
  AssetSyncResult
} from "../asset-sync/AssetSyncTypes";

export interface AssetAutomationConfig {
  scanner: AssetScannerConfig;
  watcher: AssetWatcherConfig;
  sync: AssetSyncConfig;
  initialScan: boolean;
}

export interface AssetAutomationStatus {
  running: boolean;
  initialScanCompleted: boolean;
  lastScan?: AssetScanResult;
  lastSync?: AssetSyncResult;
  lastError?: string;
  processedEvents: number;
}

export interface AssetAutomationStartResult {
  scan?: AssetScanResult;
  sync?: AssetSyncResult;
  watcherStarted: boolean;
}
