import type {AssetDependency} from "../asset-dependency/AssetDependencyTypes";

import type {
  AssetCleanupConfig,
  AssetCleanupPlan,
  AssetCleanupReport,
  CleanupAsset,
} from "./AssetCleanupTypes";

import {
  calculateAssetBytes,
  findOrphanAssets,
  filterCleanupCandidates,
  getReferencedAssetIds,
} from "./AssetCleanupUtils";

export class AssetCleanupEngine {
  analyze(
    assets: CleanupAsset[],
    dependencies: AssetDependency[],
    config: AssetCleanupConfig = {},
  ): AssetCleanupReport {
    const referenced = getReferencedAssetIds(dependencies);
    const protectedIds = new Set(config.protectedAssetIds ?? []);

    const orphanAssets = findOrphanAssets(
      assets,
      dependencies,
      config,
    );

    const protectedAssets = assets
      .filter((asset) => protectedIds.has(asset.id))
      .map((asset) => asset.id);

    const orphanFiles = orphanAssets.map((item) => item.asset);

    return {
      totalAssets: assets.length,
      referencedAssets: assets.filter((asset) =>
        referenced.has(asset.id),
      ).length,
      orphanAssets,
      protectedAssets,
      reclaimableBytes: calculateAssetBytes(orphanFiles),
    };
  }

  createPlan(
    assets: CleanupAsset[],
    dependencies: AssetDependency[],
    config: AssetCleanupConfig = {},
  ): AssetCleanupPlan {
    const report = this.analyze(assets, dependencies, config);

    const candidates = filterCleanupCandidates(
      report.orphanAssets.map((item) => item.asset),
      config,
    );

    const candidateIds = new Set(candidates.map((asset) => asset.id));

    const skipped = report.orphanAssets
      .map((item) => item.asset)
      .filter((asset) => !candidateIds.has(asset.id));

    return {
      createdAt: Date.now(),
      dryRun: true,
      candidates,
      skipped,
      totalBytes: calculateAssetBytes(candidates),
    };
  }
}
