export interface AssetVersion {
  assetId: string;
  version: number;
  prompt: string;
  hash: string;
  filePath: string;
  createdAt: string;
}

export interface AssetCacheEntry {
  assetId: string;
  hash: string;
  filePath: string;
  version: number;
  createdAt: string;
  lastUsedAt: string;
  hitCount: number;
}

export interface AssetCacheConfig {
  enabled: boolean;
  directory: string;
  maxEntries: number;
  invalidateOnPromptChange: boolean;
}

export interface AssetCacheLookup {
  found: boolean;
  entry?: AssetCacheEntry;
  reason?: string;
}

export interface AssetVersionHistory {
  assetId: string;
  versions: AssetVersion[];
  currentVersion: number;
}
