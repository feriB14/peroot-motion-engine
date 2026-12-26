import type { AssetSyncConfig } from "./AssetSyncTypes";

export const ASSET_SYNC_PRESETS: Record<
  string,
  AssetSyncConfig
> = {
  publicAssets: {
    rootDirectory: "public",
    autoRegister: true,
    removeMissing: true
  },

  generatedAssets: {
    rootDirectory: "public/images/generated",
    autoRegister: true,
    removeMissing: false,
    supportedExtensions: [
      ".png",
      ".jpg",
      ".jpeg",
      ".webp",
      ".svg"
    ]
  },

  audioAssets: {
    rootDirectory: "public/audio",
    autoRegister: true,
    removeMissing: false,
    supportedExtensions: [
      ".mp3",
      ".wav",
      ".aac",
      ".ogg",
      ".m4a"
    ]
  }
};
