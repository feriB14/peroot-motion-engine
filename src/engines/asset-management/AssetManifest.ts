import type { ManagedAssetMetadata } from "./AssetManagementTypes";
import type { AssetCatalogManager } from "./AssetCatalogManager";

export type AssetManifest = {
  schemaVersion: 1;
  generatedAt: number;
  totalAssets: number;
  totalBytes: number;
  assets: ManagedAssetMetadata[];
};

export function createAssetManifest(
  catalog: AssetCatalogManager
): AssetManifest {
  const assets = catalog.list();

  return {
    schemaVersion: 1,
    generatedAt: Date.now(),
    totalAssets: assets.length,
    totalBytes: assets.reduce(
      (sum, asset) => sum + asset.sizeBytes,
      0
    ),
    assets,
  };
}

export function serializeAssetManifest(
  manifest: AssetManifest
): string {
  return JSON.stringify(manifest, null, 2);
}
