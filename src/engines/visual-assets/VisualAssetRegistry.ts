import { VisualAsset } from "./VisualAssetTypes";

export class VisualAssetRegistry {
  private assets = new Map<string, VisualAsset>();

  register(asset: VisualAsset): void {
    if (this.assets.has(asset.id)) {
      throw new Error(`Asset already exists: ${asset.id}`);
    }

    this.assets.set(asset.id, asset);
  }

  update(asset: VisualAsset): void {
    if (!this.assets.has(asset.id)) {
      throw new Error(`Asset not found: ${asset.id}`);
    }

    this.assets.set(asset.id, asset);
  }

  get(id: string): VisualAsset | undefined {
    return this.assets.get(id);
  }

  getAll(): VisualAsset[] {
    return Array.from(this.assets.values());
  }

  getByScene(sceneId: string): VisualAsset[] {
    return this.getAll().filter((asset) =>
      asset.sceneIds.includes(sceneId),
    );
  }

  getByStatus(status: VisualAsset["status"]): VisualAsset[] {
    return this.getAll().filter(
      (asset) => asset.status === status,
    );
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

export const visualAssetRegistry = new VisualAssetRegistry();
