import type {AssetDependency} from "../asset-dependency/AssetDependencyTypes";
import type {
  AssetCleanupConfig,
  CleanupAsset,
  OrphanAsset,
} from "./AssetCleanupTypes";

export const getReferencedAssetIds = (
  dependencies: AssetDependency[],
): Set<string> => {
  const referenced = new Set<string>();

  for (const dependency of dependencies) {
    if (dependency.source.type === "asset") {
      referenced.add(dependency.source.id);
    }

    if (dependency.target.type === "asset") {
      referenced.add(dependency.target.id);
    }
  }

  return referenced;
};

export const findOrphanAssets = (
  assets: CleanupAsset[],
  dependencies: AssetDependency[],
  config: AssetCleanupConfig = {},
): OrphanAsset[] => {
  if (config.includeUnreferenced === false) return [];

  const referenced = getReferencedAssetIds(dependencies);
  const protectedIds = new Set(config.protectedAssetIds ?? []);

  return assets
    .filter((asset) => {
      return !referenced.has(asset.id) && !protectedIds.has(asset.id);
    })
    .map((asset) => ({
      asset,
      reason: "unreferenced" as const,
    }));
};

export const calculateAssetBytes = (
  assets: CleanupAsset[],
): number => {
  return assets.reduce(
    (total, asset) => total + Math.max(0, asset.sizeBytes ?? 0),
    0,
  );
};

export const filterCleanupCandidates = (
  assets: CleanupAsset[],
  config: AssetCleanupConfig,
  now = Date.now(),
): CleanupAsset[] => {
  const minimumAge = Math.max(0, config.minimumAgeMs ?? 0);

  return assets.filter((asset) => {
    const createdAt = (asset as CleanupAsset & {createdAt?: number}).createdAt;

    if (createdAt === undefined) {
      return minimumAge === 0;
    }

    return now - createdAt >= minimumAge;
  });
};
