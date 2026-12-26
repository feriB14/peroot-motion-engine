import {
  createAssetHash,
} from "./AssetCacheUtils";

import {
  ASSET_CACHE_PRESETS,
} from "./AssetCachePresets";

import {
  AssetCacheManager,
} from "./AssetCacheManager";

export const EXAMPLE_ASSET_INPUT = {
  prompt: "Ancient Javanese royal palace",
  negativePrompt: "blurry, distorted, watermark",
  width: 1920,
  height: 1080,
  providerId: "example-provider",
  format: "png",
};

export const EXAMPLE_ASSET_HASH =
  createAssetHash(EXAMPLE_ASSET_INPUT);

export const exampleAssetCache =
  new AssetCacheManager(
    ASSET_CACHE_PRESETS.development,
  );
