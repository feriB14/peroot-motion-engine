export type AssetChangeType =
  | "add"
  | "change"
  | "unlink"
  | "addDir"
  | "unlinkDir";

export interface AssetChangeEvent {
  type: AssetChangeType;
  path: string;
  timestamp: string;
}

export interface AssetWatcherConfig {
  directories: string[];
  ignored?: string[];
  ignoreInitial?: boolean;
  awaitWriteFinish?: boolean;
  debounceMs?: number;
}

export type AssetChangeListener = (
  event: AssetChangeEvent
) => void;

export interface AssetWatcherStatus {
  running: boolean;
  watchedDirectories: string[];
  eventCount: number;
  lastEvent?: AssetChangeEvent;
}
