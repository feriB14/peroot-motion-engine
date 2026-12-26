import { AssetCatalogManager } from "./AssetCatalogManager";
import { AssetMemoryCache } from "./AssetMemoryCache";
import { AssetStorageService } from "./AssetStorageService";
import { AssetCatalogPersistence } from "./AssetCatalogPersistence";
import { createAssetManifest } from "./AssetManifest";
import type { AssetStorageAdapter } from "./AssetManagementTypes";

export class AssetManagementEngine {
  readonly catalog = new AssetCatalogManager();
  readonly cache = new AssetMemoryCache();

  private storageService: AssetStorageService;

  constructor(
    storage: AssetStorageAdapter,
    private readonly persistence?: AssetCatalogPersistence
  ) {
    this.storageService = new AssetStorageService(
      storage,
      this.catalog,
      this.cache
    );
  }

  async initialize(): Promise<void> {
    if (!this.persistence) return;

    const restored = await this.persistence.load();

    for (const asset of restored.list()) {
      if (!this.catalog.get(asset.id)) {
        this.catalog.add(asset);
      }
    }
  }

  async saveFile(
    asset: Parameters<AssetStorageService["save"]>[0],
    file: Blob
  ) {
    const result = await this.storageService.save(asset, file);
    await this.persistence?.save(this.catalog);
    return result;
  }

  async loadFile(assetId: string): Promise<Blob | undefined> {
    return this.storageService.load(assetId);
  }

  async deleteAsset(assetId: string): Promise<void> {
    await this.storageService.delete(assetId);
    await this.persistence?.save(this.catalog);
  }

  async saveCatalog(): Promise<void> {
    await this.persistence?.save(this.catalog);
  }

  createManifest() {
    return createAssetManifest(this.catalog);
  }

  getStatistics() {
    return this.catalog.getStatistics();
  }
}
