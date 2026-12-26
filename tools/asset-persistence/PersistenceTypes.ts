import { VisualAssetManifest } from "../../src/engines/asset-manifest/ManifestTypes";
import {
  AssetCacheEntry,
  AssetVersionHistory,
} from "../../src/engines/asset-cache/AssetCacheTypes";

export interface AssetPersistenceConfig {
  rootDirectory: string;
  manifestFileName: string;
  cacheFileName: string;
  versionFileName: string;
  prettyPrint: boolean;
}

export interface AssetPersistenceData {
  manifest: VisualAssetManifest;
  cache: AssetCacheEntry[];
  versions: AssetVersionHistory[];
}

export interface PersistenceResult {
  success: boolean;
  filePath: string;
  error?: string;
}
