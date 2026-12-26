import {
  VisualAsset,
  VisualAssetScene,
  VisualAssetPipelineConfig,
} from "./VisualAssetTypes";

export const slugifyAssetName = (value: string): string => {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

export const createAssetFileName = (
  sceneId: string,
  assetName: string,
): string => {
  return `${slugifyAssetName(sceneId)}-${slugifyAssetName(assetName)}.png`;
};

export const buildVisualAssetPrompt = (
  scene: VisualAssetScene,
  config: VisualAssetPipelineConfig,
): string => {
  const keywords = scene.visualKeywords.join(", ");

  return [
    config.style,
    `Scene: ${scene.title}`,
    `Description: ${scene.description}`,
    `Visual elements: ${keywords}`,
    scene.location ? `Location: ${scene.location}` : "",
    "High quality composition.",
    "Consistent visual style across the entire video.",
    "No captions or text unless explicitly requested.",
  ].filter(Boolean).join(". ");
};

export const validateVisualAsset = (
  asset: VisualAsset,
): string[] => {
  const errors: string[] = [];

  if (!asset.id.trim()) errors.push("Asset ID is required");
  if (!asset.name.trim()) errors.push("Asset name is required");
  if (!asset.prompt.trim()) errors.push("Asset prompt is required");
  if (!asset.fileName.trim()) errors.push("File name is required");
  if (!asset.publicPath.trim()) errors.push("Public path is required");

  if (asset.width <= 0) errors.push("Width must be positive");
  if (asset.height <= 0) errors.push("Height must be positive");

  return errors;
};

export const getAssetPublicPath = (
  directory: string,
  fileName: string,
): string => {
  const cleanDirectory = directory.replace(/\/+$/, "");
  return `${cleanDirectory}/${fileName}`;
};

export const getPendingAssets = (
  assets: VisualAsset[],
): VisualAsset[] => {
  return assets.filter((asset) => asset.status === "planned");
};
