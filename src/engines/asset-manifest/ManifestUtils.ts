import {
  VisualAssetManifest,
  ManifestValidationResult,
  ManifestSummary,
} from "./ManifestTypes";

export const createManifestId = (
  projectName: string,
): string => {
  return projectName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

export const validateManifest = (
  manifest: VisualAssetManifest,
): ManifestValidationResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  const assetIds = new Set<string>();
  const sceneIds = new Set<string>();

  manifest.assets.forEach((asset) => {
    if (assetIds.has(asset.id)) {
      errors.push(`Duplicate asset ID: ${asset.id}`);
    }

    assetIds.add(asset.id);

    if (!asset.fileName.trim()) {
      errors.push(`Missing filename: ${asset.id}`);
    }

    if (!asset.prompt.trim()) {
      warnings.push(`Missing prompt: ${asset.id}`);
    }
  });

  manifest.scenes.forEach((scene) => {
    if (sceneIds.has(scene.id)) {
      errors.push(`Duplicate scene ID: ${scene.id}`);
    }

    sceneIds.add(scene.id);

    scene.assetIds.forEach((assetId) => {
      if (!assetIds.has(assetId)) {
        errors.push(
          `Scene ${scene.id} references missing asset ${assetId}`,
        );
      }
    });
  });

  manifest.assets.forEach((asset) => {
    asset.sceneIds.forEach((sceneId) => {
      if (!sceneIds.has(sceneId)) {
        warnings.push(
          `Asset ${asset.id} references unknown scene ${sceneId}`,
        );
      }
    });
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
};

export const summarizeManifest = (
  manifest: VisualAssetManifest,
): ManifestSummary => {
  const assets = manifest.assets;

  return {
    totalAssets: assets.length,
    totalScenes: manifest.scenes.length,
    plannedAssets: assets.filter(
      (asset) => asset.status === "planned",
    ).length,
    generatedAssets: assets.filter(
      (asset) => asset.status === "generated",
    ).length,
    approvedAssets: assets.filter(
      (asset) => asset.status === "approved",
    ).length,
    rejectedAssets: assets.filter(
      (asset) => asset.status === "rejected",
    ).length,
  };
};

export const getAssetsForScene = (
  manifest: VisualAssetManifest,
  sceneId: string,
) => {
  return manifest.assets.filter(
    (asset) => asset.sceneIds.includes(sceneId),
  );
};

export const getManifestTimestamp = (): string => {
  return new Date().toISOString();
};
