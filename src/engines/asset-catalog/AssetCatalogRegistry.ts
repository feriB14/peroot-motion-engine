import {AssetCatalogEngine} from "./AssetCatalogEngine";

class AssetCatalogRegistry {
  private catalogs = new Map<string, AssetCatalogEngine>();

  create(name: string): AssetCatalogEngine {
    const existing = this.catalogs.get(name);

    if (existing) return existing;

    const catalog = new AssetCatalogEngine();
    this.catalogs.set(name, catalog);

    return catalog;
  }

  get(name: string): AssetCatalogEngine | undefined {
    return this.catalogs.get(name);
  }

  remove(name: string): boolean {
    return this.catalogs.delete(name);
  }

  getNames(): string[] {
    return Array.from(this.catalogs.keys());
  }

  clear(): void {
    this.catalogs.clear();
  }
}

export const assetCatalogRegistry = new AssetCatalogRegistry();
