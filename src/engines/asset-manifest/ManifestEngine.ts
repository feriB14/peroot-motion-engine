import {
  VisualAssetManifest,
  ManifestScene,
} from "./ManifestTypes";

import { VisualAsset } from "../visual-assets/VisualAssetTypes";

import {
  createManifestId,
  getManifestTimestamp,
} from "./ManifestUtils";

export const createVisualAssetManifest = (
  projectName: string,
  assets: VisualAsset[] = [],
  scenes: ManifestScene[] = [],
): VisualAssetManifest => {
  const now = getManifestTimestamp();

  return {
    schemaVersion: "1.0.0",

    metadata: {
      projectId: createManifestId(projectName),
      projectName,
      version: "1.0.0",
      createdAt: now,
      updatedAt: now,
    },

    assets,
    scenes,
  };
};

export const addManifestAsset = (
  manifest: VisualAssetManifest,
  asset: VisualAsset,
): VisualAssetManifest => {
  if (manifest.assets.some((item) => item.id === asset.id)) {
    throw new Error(`Asset already exists: ${asset.id}`);
  }

  return {
    ...manifest,
    metadata: {
      ...manifest.metadata,
      updatedAt: getManifestTimestamp(),
    },
    assets: [...manifest.assets, asset],
  };
};

export const updateManifestAsset = (
  manifest: VisualAssetManifest,
  updatedAsset: VisualAsset,
): VisualAssetManifest => {
  const exists = manifest.assets.some(
    (asset) => asset.id === updatedAsset.id,
  );

  if (!exists) {
    throw new Error(`Asset not found: ${updatedAsset.id}`);
  }

  return {
    ...manifest,
    metadata: {
      ...manifest.metadata,
      updatedAt: getManifestTimestamp(),
    },
    assets: manifest.assets.map((asset) =>
      asset.id === updatedAsset.id
        ? updatedAsset
        : asset,
    ),
  };
};

export const removeManifestAsset = (
  manifest: VisualAssetManifest,
  assetId: string,
): VisualAssetManifest => {
  return {
    ...manifest,
    metadata: {
      ...manifest.metadata,
      updatedAt: getManifestTimestamp(),
    },
    assets: manifest.assets.filter(
      (asset) => asset.id !== assetId,
    ),
    scenes: manifest.scenes.map((scene) => ({
      ...scene,
      assetIds: scene.assetIds.filter(
        (id) => id !== assetId,
      ),
    })),
  };
};

export const addManifestScene = (
  manifest: VisualAssetManifest,
  scene: ManifestScene,
): VisualAssetManifest => {
  if (manifest.scenes.some((item) => item.id === scene.id)) {
    throw new Error(`Scene already exists: ${scene.id}`);
  }

  return {
    ...manifest,
    metadata: {
      ...manifest.metadata,
      updatedAt: getManifestTimestamp(),
    },
    scenes: [...manifest.scenes, scene],
  };
};
