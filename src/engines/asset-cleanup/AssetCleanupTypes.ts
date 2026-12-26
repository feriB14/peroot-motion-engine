export interface CleanupAsset {
  id: string;
  path?: string;
  name?: string;
  sizeBytes?: number;
}

export interface AssetCleanupConfig {
  protectedAssetIds?: string[];
  minimumAgeMs?: number;
  includeUnreferenced?: boolean;
}

export interface OrphanAsset {
  asset: CleanupAsset;
  reason: "unreferenced" | "missing-from-graph";
}

export interface AssetCleanupReport {
  totalAssets: number;
  referencedAssets: number;
  orphanAssets: OrphanAsset[];
  protectedAssets: string[];
  reclaimableBytes: number;
}

export interface AssetCleanupPlan {
  createdAt: number;
  dryRun: boolean;
  candidates: CleanupAsset[];
  skipped: CleanupAsset[];
  totalBytes: number;
}
