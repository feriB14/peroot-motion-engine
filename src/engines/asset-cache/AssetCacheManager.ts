import {
  AssetCacheConfig,
  AssetCacheEntry,
  AssetCacheLookup,
} from "./AssetCacheTypes";

import {
  createCacheTimestamp,
} from "./AssetCacheUtils";

export class AssetCacheManager {
  private entries = new Map<string, AssetCacheEntry>();

  constructor(
    private config: AssetCacheConfig,
  ) {}

  lookup(
    assetId: string,
    hash: string,
  ): AssetCacheLookup {
    if (!this.config.enabled) {
      return {
        found: false,
        reason: "Cache is disabled",
      };
    }

    const entry = this.entries.get(assetId);

    if (!entry) {
      return {
        found: false,
        reason: "Asset is not cached",
      };
    }

    if (entry.hash !== hash) {
      return {
        found: false,
        reason: "Asset hash has changed",
      };
    }

    entry.lastUsedAt = createCacheTimestamp();
    entry.hitCount += 1;

    return {
      found: true,
      entry,
    };
  }

  register(entry: AssetCacheEntry): void {
    if (!this.config.enabled) return;

    this.entries.set(entry.assetId, entry);

    this.evictOverflow();
  }

  invalidate(assetId: string): boolean {
    return this.entries.delete(assetId);
  }

  clear(): void {
    this.entries.clear();
  }

  getAll(): AssetCacheEntry[] {
    return Array.from(this.entries.values());
  }

  get size(): number {
    return this.entries.size;
  }

  private evictOverflow(): void {
    while (this.entries.size > this.config.maxEntries) {
      const oldest = this.getOldestEntry();

      if (!oldest) break;

      this.entries.delete(oldest.assetId);
    }
  }

  private getOldestEntry(): AssetCacheEntry | undefined {
    return this.getAll().sort(
      (a, b) =>
        new Date(a.lastUsedAt).getTime() -
        new Date(b.lastUsedAt).getTime(),
    )[0];
  }
}
