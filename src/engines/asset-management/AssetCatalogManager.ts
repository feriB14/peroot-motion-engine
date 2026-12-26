import type {
  ManagedAssetMetadata,
  AssetSearchOptions,
} from "./AssetManagementTypes";

export class AssetCatalogManager {
  private assets = new Map<string, ManagedAssetMetadata>();

  add(asset: ManagedAssetMetadata): void {
    if (this.assets.has(asset.id)) {
      throw new Error(`Asset ID sudah terdaftar: ${asset.id}`);
    }

    this.assets.set(asset.id, { ...asset });
  }

  update(
    id: string,
    changes: Partial<ManagedAssetMetadata>
  ): ManagedAssetMetadata {
    const current = this.assets.get(id);
    if (!current) throw new Error(`Asset tidak ditemukan: ${id}`);

    const updated = {
      ...current,
      ...changes,
      id: current.id,
      updatedAt: Date.now(),
    };

    this.assets.set(id, updated);
    return { ...updated };
  }

  get(id: string): ManagedAssetMetadata | undefined {
    const asset = this.assets.get(id);
    return asset ? { ...asset } : undefined;
  }

  remove(id: string): boolean {
    return this.assets.delete(id);
  }

  list(): ManagedAssetMetadata[] {
    return Array.from(this.assets.values()).map((asset) => ({
      ...asset,
      tags: [...asset.tags],
    }));
  }

  search(options: AssetSearchOptions = {}): ManagedAssetMetadata[] {
    const query = options.query?.trim().toLowerCase();

    return this.list().filter((asset) => {
      if (options.type && asset.type !== options.type) return false;
      if (options.status && asset.status !== options.status) return false;

      if (
        options.tags?.length &&
        !options.tags.every((tag) => asset.tags.includes(tag))
      ) {
        return false;
      }

      if (
        query &&
        !asset.name.toLowerCase().includes(query) &&
        !asset.id.toLowerCase().includes(query) &&
        !asset.tags.some((tag) => tag.toLowerCase().includes(query))
      ) {
        return false;
      }

      return true;
    });
  }

  findDuplicate(checksum: string): ManagedAssetMetadata | undefined {
    if (!checksum) return undefined;

    const asset = this.list().find(
      (item) => item.checksum === checksum
    );

    return asset;
  }

  getStatistics() {
    const assets = this.list();

    return {
      total: assets.length,
      totalBytes: assets.reduce(
        (total, asset) => total + asset.sizeBytes,
        0
      ),
      byType: {
        image: assets.filter((a) => a.type === "image").length,
        video: assets.filter((a) => a.type === "video").length,
        audio: assets.filter((a) => a.type === "audio").length,
        font: assets.filter((a) => a.type === "font").length,
        other: assets.filter((a) => a.type === "other").length,
      },
      errors: assets.filter((a) => a.status === "error").length,
      pending: assets.filter((a) => a.status === "pending").length,
    };
  }
}
