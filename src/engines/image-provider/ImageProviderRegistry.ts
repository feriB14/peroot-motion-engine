import { ImageProvider } from "./ImageProviderTypes";

export class ImageProviderRegistry {
  private providers = new Map<string, ImageProvider>();

  register(provider: ImageProvider): void {
    if (this.providers.has(provider.id)) {
      throw new Error(
        `Provider already registered: ${provider.id}`,
      );
    }

    this.providers.set(provider.id, provider);
  }

  get(id: string): ImageProvider | undefined {
    return this.providers.get(id);
  }

  getAll(): ImageProvider[] {
    return Array.from(this.providers.values());
  }

  getAvailable(): ImageProvider[] {
    return this.getAll().filter(
      (provider) => provider.status === "available",
    );
  }

  remove(id: string): boolean {
    return this.providers.delete(id);
  }

  clear(): void {
    this.providers.clear();
  }

  get size(): number {
    return this.providers.size;
  }
}

export const imageProviderRegistry =
  new ImageProviderRegistry();
