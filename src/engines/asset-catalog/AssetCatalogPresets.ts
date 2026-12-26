import type {AssetCategory} from "./AssetCatalogTypes";

export const ASSET_CATEGORY_LABELS: Record<AssetCategory, string> = {
  background: "Background",
  character: "Character",
  object: "Object",
  icon: "Icon",
  map: "Map",
  texture: "Texture",
  audio: "Audio",
  font: "Font",
  other: "Other",
};

export const DEFAULT_ASSET_TAGS = [
  "documentary",
  "historical",
  "cinematic",
  "futuristic",
  "illustration",
  "generated",
  "manual",
];
