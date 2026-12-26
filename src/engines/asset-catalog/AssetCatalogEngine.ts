import type {
  AssetCatalogFilter,
  AssetCatalogSummary,
  AssetMetadata,
} from "./AssetCatalogTypes";

import {
  calculateCatalogBytes,
  matchesAssetFilter,
  sortAssetsByName,
} from "./AssetCatalogUtils";

export class AssetCatalogEngine {
  private assets = new Map<string, AssetMetadata>();

  add(asset: AssetMetadata): AssetMetadata {
    const now = Date.now();

    const metadata: AssetMetadata = {
      ...asset,
      tags: [...new Set(asset.tags ?? [])],
      createdAt: asset.createdAt || now,
      updatedAt: now,
    };

    this.assets.set(metadata.id, metadata);
    return metadata;
  }

  update(
    id: string,
    updates: Partial<Omit<AssetMetadata, "id" | "createdAt">>,
  ): AssetMetadata | undefined {
    const current = this.assets.get(id);

    if (!current) return undefined;

    const updated: AssetMetadata = {
      ...current,
      ...updates,
      id: current.id,
      createdAt: current.createdAt,
      tags: updates.tags
        ? [...new Set(updates.tags)]
        : current.tags,
      updatedAt: Date.now(),
    };

    this.assets.set(id, updated);
    return updated;
  }

  get(id: string): AssetMetadata | undefined {
    return this.assets.get(id);
  }

  remove(id: string): boolean {
    return this.assets.delete(id);
  }

  getAll(): AssetMetadata[] {
    return Array.from(this.assets.values());
  }

  search(filter: AssetCatalogFilter = {}): AssetMetadata[] {
    return sortAssetsByName(
      this.getAll().filter((asset) =>
        matchesAssetFilter(asset, filter),
      ),
    );
  }

  getSummary(): AssetCatalogSummary {
    const assets = this.getAll();

    const categoryCounts: Record<string, number> = {};
    const mediaTypeCounts: Record<string, number> = {};

    for (const asset of assets) {
      categoryCounts[asset.category] =
        (categoryCounts[asset.category] ?? 0) + 1;

      mediaTypeCounts[asset.mediaType] =
        (mediaTypeCounts[asset.mediaType] ?? 0) + 1;
    }

    return {
      totalAssets: assets.length,
      totalBytes: calculateCatalogBytes(assets),
      categoryCounts,
      mediaTypeCounts,
    };
  }

  clear(): void {
    this.assets.clear();
  }

  get size(): number {
    return this.assets.size;
  }
}
