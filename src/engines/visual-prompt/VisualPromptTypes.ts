export type VisualGenre =
  | "historical"
  | "documentary"
  | "legend"
  | "educational"
  | "cinematic"
  | "futuristic";

export type VisualCameraAngle =
  | "wide"
  | "medium"
  | "closeup"
  | "aerial"
  | "lowAngle"
  | "highAngle";

export type VisualPromptStyle = {
  genre: VisualGenre;
  artStyle: string;
  colorPalette: string;
  lighting: string;
  atmosphere: string;
  aspectRatio: "16:9" | "9:16" | "1:1";
};

export type VisualPromptInput = {
  sceneId: string;
  sceneTitle: string;
  visualDescription: string;
  keywords: string[];
  characters?: string[];
  location?: string;
  cameraAngle?: VisualCameraAngle;
};

export type GeneratedVisualPrompt = {
  sceneId: string;
  prompt: string;
  negativePrompt: string;
  cameraAngle: VisualCameraAngle;
  aspectRatio: string;
  style: VisualPromptStyle;
};

export type VisualPromptConfig = {
  style: VisualPromptStyle;
  defaultCameraAngle: VisualCameraAngle;
  negativePrompt: string;
  includeKeywords: boolean;
  includeCharacterConsistency: boolean;
};
