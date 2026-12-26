import type { AssetStorageAdapter } from "./AssetManagementTypes";

export class MemoryAssetStorage implements AssetStorageAdapter {
  private files = new Map<string, Blob>();

  async store(
    assetId: string,
    file: Blob,
    fileName: string
  ): Promise<string> {
    if (!assetId.trim()) throw new Error("Asset ID kosong.");
    if (file.size <= 0) throw new Error("File kosong.");

    this.files.set(assetId, file);
    return `memory://${encodeURIComponent(assetId)}/${encodeURIComponent(fileName)}`;
  }

  async remove(assetId: string): Promise<void> {
    this.files.delete(assetId);
  }

  async read(assetId: string): Promise<Blob | undefined> {
    return this.files.get(assetId);
  }

  get size(): number {
    return this.files.size;
  }

  clear(): void {
    this.files.clear();
  }
}
