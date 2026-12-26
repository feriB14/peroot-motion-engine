import type {
  VisualPromptStyle,
  VisualPromptConfig,
} from "./VisualPromptTypes";

export const VISUAL_STYLES: Record<
  string,
  VisualPromptStyle
> = {
  historical: {
    genre: "historical",
    artStyle: "cinematic historical realism",
    colorPalette: "earth tones, bronze, dark brown, muted gold",
    lighting: "natural cinematic lighting",
    atmosphere: "historical, dramatic, atmospheric",
    aspectRatio: "16:9",
  },

  documentary: {
    genre: "documentary",
    artStyle: "photorealistic documentary cinematography",
    colorPalette: "natural realistic colors",
    lighting: "balanced natural lighting",
    atmosphere: "realistic, informative, immersive",
    aspectRatio: "16:9",
  },

  legend: {
    genre: "legend",
    artStyle: "cinematic mythological realism",
    colorPalette: "deep earth tones, volcanic red, golden highlights",
    lighting: "dramatic volumetric lighting",
    atmosphere: "mysterious, epic, mythical",
    aspectRatio: "16:9",
  },

  educational: {
    genre: "educational",
    artStyle: "clean cinematic educational illustration",
    colorPalette: "balanced blue, white, warm neutral colors",
    lighting: "soft studio lighting",
    atmosphere: "clear, engaging, informative",
    aspectRatio: "16:9",
  },

  cinematic: {
    genre: "cinematic",
    artStyle: "high-end cinematic film still",
    colorPalette: "cinematic teal and orange",
    lighting: "dramatic film lighting",
    atmosphere: "immersive, emotional, dramatic",
    aspectRatio: "16:9",
  },

  futuristic: {
    genre: "futuristic",
    artStyle: "futuristic science fiction concept art",
    colorPalette: "electric blue, cyan, dark navy",
    lighting: "neon volumetric lighting",
    atmosphere: "technological, mysterious, futuristic",
    aspectRatio: "16:9",
  },
};

export const VISUAL_PROMPT_CONFIGS: Record<
  string,
  VisualPromptConfig
> = {
  historical: {
    style: VISUAL_STYLES.historical,
    defaultCameraAngle: "wide",
    negativePrompt:
      "low quality, blurry, distorted anatomy, extra limbs, text, watermark, logo, modern objects in historical scenes",
    includeKeywords: true,
    includeCharacterConsistency: true,
  },

  legend: {
    style: VISUAL_STYLES.legend,
    defaultCameraAngle: "wide",
    negativePrompt:
      "low quality, blurry, deformed face, extra limbs, watermark, logo, modern buildings, text",
    includeKeywords: true,
    includeCharacterConsistency: true,
  },

  documentary: {
    style: VISUAL_STYLES.documentary,
    defaultCameraAngle: "wide",
    negativePrompt:
      "low quality, blurry, artificial anatomy, watermark, logo, text",
    includeKeywords: true,
    includeCharacterConsistency: false,
  },
};
