import type { VideoProject } from "../VideoTypes";
import type { AssetCatalogManager } from "./AssetCatalogManager";
import type { ManagedAssetMetadata } from "./AssetManagementTypes";
import { resolveProjectAssetReferences } from "./AssetReferenceResolver";

export type ProjectAssetSummary = {
  projectId: string;
  totalReferences: number;
  uniqueAssets: number;
  missingAssets: string[];
  unusedAssets: string[];
  assets: ManagedAssetMetadata[];
};

export function buildProjectAssetSummary(
  project: VideoProject,
  catalog: AssetCatalogManager
): ProjectAssetSummary {
  const report = resolveProjectAssetReferences(project, catalog);

  const assets = report.referencedIds
    .map((id) => catalog.get(id))
    .filter(
      (asset): asset is ManagedAssetMetadata => asset !== undefined
    );

  return {
    projectId: project.id,
    totalReferences: report.totalReferences,
    uniqueAssets: report.referencedIds.length,
    missingAssets: report.missingIds,
    unusedAssets: report.unusedIds,
    assets,
  };
}
