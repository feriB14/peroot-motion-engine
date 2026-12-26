export class AssetUrlRegistry {
  private urls = new Map<string, string>();

  create(assetId: string, blob: Blob): string {
    this.revoke(assetId);

    const url = URL.createObjectURL(blob);
    this.urls.set(assetId, url);

    return url;
  }

  get(assetId: string): string | undefined {
    return this.urls.get(assetId);
  }

  revoke(assetId: string): void {
    const url = this.urls.get(assetId);
    if (!url) return;

    URL.revokeObjectURL(url);
    this.urls.delete(assetId);
  }

  revokeAll(): void {
    for (const url of this.urls.values()) {
      URL.revokeObjectURL(url);
    }

    this.urls.clear();
  }

  get size(): number {
    return this.urls.size;
  }
}
