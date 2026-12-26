import {
  VisualAsset,
  VisualAssetScene,
  VisualAssetPipelineConfig,
  VisualAssetPipelineResult,
} from "./VisualAssetTypes";

import {
  buildVisualAssetPrompt,
  createAssetFileName,
  getAssetPublicPath,
} from "./VisualAssetUtils";

export const createSceneVisualAsset = (
  scene: VisualAssetScene,
  config: VisualAssetPipelineConfig,
): VisualAsset => {
  const fileName = createAssetFileName(
    scene.id,
    scene.title,
  );

  return {
    id: `asset-${scene.id}`,
    name: scene.title,
    type: "background",
    sceneIds: [scene.id],
    prompt: buildVisualAssetPrompt(scene, config),
    negativePrompt: config.negativePrompt,
    fileName,
    publicPath: getAssetPublicPath(
      config.outputDirectory,
      fileName,
    ),
    status: "planned",
    location: scene.location,
    width: config.width,
    height: config.height,
  };
};

export const createVisualAssetPipeline = (
  scenes: VisualAssetScene[],
  config: VisualAssetPipelineConfig,
): VisualAssetPipelineResult => {
  const assets = scenes.map((scene) =>
    createSceneVisualAsset(scene, config),
  );

  return summarizeVisualAssets(assets);
};

export const summarizeVisualAssets = (
  assets: VisualAsset[],
): VisualAssetPipelineResult => {
  return {
    assets,
    totalAssets: assets.length,
    pendingAssets: assets.filter(
      (asset) => asset.status === "planned",
    ).length,
    generatedAssets: assets.filter(
      (asset) => asset.status === "generated",
    ).length,
    approvedAssets: assets.filter(
      (asset) => asset.status === "approved",
    ).length,
  };
};
