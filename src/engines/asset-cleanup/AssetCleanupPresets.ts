import type {AssetCleanupConfig} from "./AssetCleanupTypes";

export const CLEANUP_PRESETS: Record<string, AssetCleanupConfig> = {
  safe: {
    protectedAssetIds: [],
    minimumAgeMs: 7 * 24 * 60 * 60 * 1000,
    includeUnreferenced: true,
  },

  conservative: {
    protectedAssetIds: [],
    minimumAgeMs: 30 * 24 * 60 * 60 * 1000,
    includeUnreferenced: true,
  },

  analysisOnly: {
    protectedAssetIds: [],
    minimumAgeMs: 0,
    includeUnreferenced: true,
  },
};
