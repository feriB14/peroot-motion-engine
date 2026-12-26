import {AssetDependencyEngine} from "./AssetDependencyEngine";

class AssetDependencyRegistry {
  private engines = new Map<string, AssetDependencyEngine>();

  create(name: string): AssetDependencyEngine {
    const existing = this.engines.get(name);
    if (existing) return existing;

    const engine = new AssetDependencyEngine();
    this.engines.set(name, engine);
    return engine;
  }

  get(name: string): AssetDependencyEngine | undefined {
    return this.engines.get(name);
  }

  remove(name: string): boolean {
    return this.engines.delete(name);
  }

  getNames(): string[] {
    return Array.from(this.engines.keys());
  }

  clear(): void {
    this.engines.clear();
  }
}

export const assetDependencyRegistry = new AssetDependencyRegistry();
