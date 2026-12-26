import type {AssetDependencyType} from "./AssetDependencyTypes";

export const ASSET_RELATION_PRESETS = {
  uses: "uses",
  background: "background",
  foreground: "foreground",
  characterReference: "character-reference",
  sceneElement: "scene-element",
  derivedFrom: "derived-from",
} as const;

export const ASSET_DEPENDENCY_TYPES: AssetDependencyType[] = [
  "asset",
  "scene",
  "character",
  "element",
];
