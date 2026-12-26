import { AssetCachePolicy } from "./AssetCachePolicy";

export class AssetMemoryCache {
  private cache: AssetCachePolicy<Blob>;

  constructor(maxBytes?: number) {
    this.cache = new AssetCachePolicy<Blob>(maxBytes);
  }

  get(assetId: string): Blob | undefined {
    return this.cache.get(assetId);
  }

  set(assetId: string, blob: Blob): void {
    this.cache.set(assetId, blob, blob.size);
  }

  remove(assetId: string): boolean {
    return this.cache.remove(assetId);
  }

  clear(): void {
    this.cache.clear();
  }

  getStats() {
    return this.cache.getStats();
  }
}
