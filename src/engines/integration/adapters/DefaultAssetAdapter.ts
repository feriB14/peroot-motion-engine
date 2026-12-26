import type { VideoProject } from "../../VideoTypes";
import type { ProjectAssetAdapter } from "../IntegrationTypes";
import type { AssetCatalogEngine } from "../../asset-catalog/AssetCatalogEngine";
import { resolveCatalogSource } from "./AssetSourceResolver";

export class DefaultAssetAdapter implements ProjectAssetAdapter {
  constructor(private catalog: AssetCatalogEngine) {}

  resolve(project: VideoProject): VideoProject {
    if (!project || !Array.isArray(project.scenes)) {
      throw new Error("Asset Adapter: struktur project tidak valid.");
    }

    const scenes = project.scenes.map((scene) => ({
      ...scene,
      elements: scene.elements.map((element) => {
        const item = element as unknown as Record<string, unknown>;

        if (typeof item.src !== "string") return element;

        const resolved = resolveCatalogSource(
          item.src,
          this.catalog,
          "image"
        );

        return {
          ...item,
          src: resolved,
        } as unknown as typeof element;
      }),
    }));

    return {
      ...project,
      scenes,
    };
  }

  getCatalog(): AssetCatalogEngine {
    return this.catalog;
  }
}
