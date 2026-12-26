import { StoredImage } from "./ImageStorageTypes";

export class ImageStorageRegistry {
  private images = new Map<string, StoredImage>();

  register(image: StoredImage): void {
    this.images.set(image.id, image);
  }

  get(id: string): StoredImage | undefined {
    return this.images.get(id);
  }

  getAll(): StoredImage[] {
    return Array.from(this.images.values());
  }

  remove(id: string): boolean {
    return this.images.delete(id);
  }

  clear(): void {
    this.images.clear();
  }

  get size(): number {
    return this.images.size;
  }
}

export const imageStorageRegistry =
  new ImageStorageRegistry();
