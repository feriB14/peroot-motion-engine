import type { VideoProject } from "../VideoTypes";
import type { AssetCatalogManager } from "./AssetCatalogManager";

export type AssetReferenceReport = {
  referencedIds: string[];
  missingIds: string[];
  unusedIds: string[];
  totalReferences: number;
};

export function resolveProjectAssetReferences(
  project: VideoProject,
  catalog: AssetCatalogManager
): AssetReferenceReport {
  const references: string[] = [];

  for (const scene of project.scenes ?? []) {
    for (const element of scene.elements ?? []) {
      if (element.assetId) references.push(element.assetId);
    }
  }

  const referencedIds = [...new Set(references)];
  const missingIds = referencedIds.filter(
    (id) => !catalog.get(id)
  );

  const unusedIds = catalog
    .list()
    .filter((asset) => !referencedIds.includes(asset.id))
    .map((asset) => asset.id);

  return {
    referencedIds,
    missingIds,
    unusedIds,
    totalReferences: references.length,
  };
}
