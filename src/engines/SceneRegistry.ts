import { SceneConfig } from "./SceneTypes";

export class SceneRegistry {
  private scenes = new Map<string, SceneConfig>();

  register(scene: SceneConfig): void {
    if (this.scenes.has(scene.id)) {
      throw new Error(
        `Scene ID already exists: ${scene.id}`
      );
    }

    this.scenes.set(scene.id, scene);
  }

  registerMany(scenes: SceneConfig[]): void {
    scenes.forEach((scene) => this.register(scene));
  }

  get(id: string): SceneConfig {
    const scene = this.scenes.get(id);

    if (!scene) {
      throw new Error(`Scene not found: ${id}`);
    }

    return scene;
  }

  getAll(): SceneConfig[] {
    return Array.from(this.scenes.values());
  }

  remove(id: string): boolean {
    return this.scenes.delete(id);
  }

  clear(): void {
    this.scenes.clear();
  }

  get size(): number {
    return this.scenes.size;
  }
}
