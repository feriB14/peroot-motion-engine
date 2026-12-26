export type AssetCacheEntry<T> = {
  key: string;
  value: T;
  sizeBytes: number;
  lastAccessed: number;
};

export class AssetCachePolicy<T> {
  private entries = new Map<string, AssetCacheEntry<T>>();
  private totalBytes = 0;

  constructor(private readonly maxBytes = 128 * 1024 * 1024) {}

  get(key: string): T | undefined {
    const entry = this.entries.get(key);
    if (!entry) return undefined;

    entry.lastAccessed = Date.now();
    return entry.value;
  }

  set(key: string, value: T, sizeBytes: number): void {
    if (!Number.isFinite(sizeBytes) || sizeBytes < 0) {
      throw new Error("Ukuran cache tidak valid.");
    }

    this.remove(key);

    if (sizeBytes > this.maxBytes) return;

    while (
      this.totalBytes + sizeBytes > this.maxBytes &&
      this.entries.size > 0
    ) {
      this.evictLeastRecentlyUsed();
    }

    this.entries.set(key, {
      key,
      value,
      sizeBytes,
      lastAccessed: Date.now(),
    });

    this.totalBytes += sizeBytes;
  }

  remove(key: string): boolean {
    const entry = this.entries.get(key);
    if (!entry) return false;

    this.totalBytes -= entry.sizeBytes;
    return this.entries.delete(key);
  }

  clear(): void {
    this.entries.clear();
    this.totalBytes = 0;
  }

  getStats() {
    return {
      entries: this.entries.size,
      usedBytes: this.totalBytes,
      maxBytes: this.maxBytes,
      usageRatio: this.maxBytes > 0
        ? this.totalBytes / this.maxBytes
        : 0,
    };
  }

  private evictLeastRecentlyUsed(): void {
    let oldest: AssetCacheEntry<T> | undefined;

    for (const entry of this.entries.values()) {
      if (!oldest || entry.lastAccessed < oldest.lastAccessed) {
        oldest = entry;
      }
    }

    if (oldest) this.remove(oldest.key);
  }
}
