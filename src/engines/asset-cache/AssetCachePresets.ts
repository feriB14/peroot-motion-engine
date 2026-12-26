import { AssetCacheConfig } from "./AssetCacheTypes";

export const ASSET_CACHE_PRESETS: Record<
  string,
  AssetCacheConfig
> = {
  default: {
    enabled: true,
    directory: ".cache/visual-assets",
    maxEntries: 1000,
    invalidateOnPromptChange: true,
  },

  development: {
    enabled: true,
    directory: ".cache/visual-assets-dev",
    maxEntries: 100,
    invalidateOnPromptChange: true,
  },

  disabled: {
    enabled: false,
    directory: ".cache/disabled",
    maxEntries: 0,
    invalidateOnPromptChange: true,
  },
};
