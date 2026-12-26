export type VisualAssetType =
  | "character"
  | "background"
  | "environment"
  | "object"
  | "map"
  | "illustration";

export type VisualAssetStatus =
  | "planned"
  | "generated"
  | "approved"
  | "rejected";

export interface VisualAsset {
  id: string;
  name: string;
  type: VisualAssetType;
  sceneIds: string[];
  prompt: string;
  negativePrompt?: string;
  fileName: string;
  publicPath: string;
  status: VisualAssetStatus;
  characterId?: string;
  location?: string;
  width: number;
  height: number;
}

export interface VisualAssetScene {
  id: string;
  title: string;
  description: string;
  visualKeywords: string[];
  characterIds?: string[];
  location?: string;
}

export interface VisualAssetPipelineConfig {
  outputDirectory: string;
  width: number;
  height: number;
  style: string;
  negativePrompt: string;
}

export interface VisualAssetPipelineResult {
  assets: VisualAsset[];
  totalAssets: number;
  pendingAssets: number;
  generatedAssets: number;
  approvedAssets: number;
}
