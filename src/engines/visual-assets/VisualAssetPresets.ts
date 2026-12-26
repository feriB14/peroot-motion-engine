import { VisualAssetPipelineConfig } from "./VisualAssetTypes";

export const VISUAL_ASSET_PRESETS: Record<
  string,
  VisualAssetPipelineConfig
> = {
  historicalDocumentary: {
    outputDirectory: "public/images/generated",
    width: 1920,
    height: 1080,
    style: "cinematic historical documentary, realistic lighting",
    negativePrompt:
      "low quality, blurry, distorted anatomy, inconsistent design, watermark, text",
  },

  cinematicLegend: {
    outputDirectory: "public/images/generated",
    width: 1920,
    height: 1080,
    style: "cinematic Indonesian folklore illustration, dramatic atmosphere",
    negativePrompt:
      "low quality, blurry, distorted anatomy, watermark, unwanted text",
  },

  educational: {
    outputDirectory: "public/images/generated",
    width: 1920,
    height: 1080,
    style: "clean educational illustration, clear composition",
    negativePrompt:
      "blurry, cluttered composition, low quality, watermark",
  },
};
