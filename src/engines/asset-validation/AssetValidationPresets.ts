import type {AssetValidationConfig} from "./AssetValidationTypes";

export const ASSET_VALIDATION_PRESETS: Record<
  string,
  AssetValidationConfig
> = {
  basic: {
    requireDescription: false,
    requireTags: false,
    requireDimensions: false,
  },

  production: {
    requireDescription: true,
    requireTags: true,
    requireDimensions: true,
    minimumWidth: 1280,
    minimumHeight: 720,
  },

  lightweight: {
    requireDescription: false,
    requireTags: true,
    requireDimensions: false,
    maximumSizeBytes: 10 * 1024 * 1024,
  },
};
