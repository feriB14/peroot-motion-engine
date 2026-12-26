import type {
  AssetStorageAdapter,
  ManagedAssetMetadata,
} from "./AssetManagementTypes";
import type { AssetCatalogManager } from "./AssetCatalogManager";
import type { AssetMemoryCache } from "./AssetMemoryCache";

export class AssetStorageService {
  constructor(
    private readonly storage: AssetStorageAdapter,
    private readonly catalog: AssetCatalogManager,
    private readonly cache?: AssetMemoryCache
  ) {}

  async save(
    asset: ManagedAssetMetadata,
    file: Blob
  ): Promise<ManagedAssetMetadata> {
    const location = await this.storage.store(
      asset.id,
      file,
      asset.name
    );

    const current = this.catalog.get(asset.id);

    const updated = current
      ? this.catalog.update(asset.id, {
          location,
          status: "ready",
          error: undefined,
        })
      : {
          ...asset,
          location,
          status: "ready" as const,
          updatedAt: Date.now(),
        };

    if (!current) this.catalog.add(updated);

    this.cache?.set(asset.id, file);

    return updated;
  }

  async load(assetId: string): Promise<Blob | undefined> {
    const cached = this.cache?.get(assetId);
    if (cached) return cached;

    const file = await this.storage.read(assetId);
    if (file) this.cache?.set(assetId, file);

    return file;
  }

  async delete(assetId: string): Promise<void> {
    await this.storage.remove(assetId);
    this.cache?.remove(assetId);
    this.catalog.remove(assetId);
  }
}
