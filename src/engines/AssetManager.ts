import {
  AssetConfig,
  AssetType,
} from "./AssetTypes";

export class AssetManager {
  private assets = new Map<string, AssetConfig>();

  register(asset: AssetConfig): void {
    if (this.assets.has(asset.id)) {
      throw new Error(
        `Asset ID already exists: ${asset.id}`
      );
    }

    this.assets.set(asset.id, asset);
  }

  registerMany(assets: AssetConfig[]): void {
    assets.forEach((asset) => {
      this.register(asset);
    });
  }

  get(id: string): AssetConfig {
    const asset = this.assets.get(id);

    if (!asset) {
      throw new Error(
        `Asset not found: ${id}`
      );
    }

    return asset;
  }

  getByType(type: AssetType): AssetConfig[] {
    return Array.from(this.assets.values())
      .filter((asset) => asset.type === type);
  }

  getAll(): AssetConfig[] {
    return Array.from(this.assets.values());
  }

  exists(id: string): boolean {
    return this.assets.has(id);
  }

  remove(id: string): boolean {
    return this.assets.delete(id);
  }

  clear(): void {
    this.assets.clear();
  }

  get size(): number {
    return this.assets.size;
  }
}
