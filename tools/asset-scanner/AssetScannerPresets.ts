import type { AssetScannerConfig } from "./AssetScannerTypes";

export const ASSET_SCANNER_PRESETS: Record<
  string,
  AssetScannerConfig
> = {
  publicImages: {
    rootDirectory: "public/images",
    recursive: true,
    includeExtensions: [
      ".png",
      ".jpg",
      ".jpeg",
      ".webp",
      ".svg"
    ],
    excludeDirectories: [
      "node_modules",
      ".git"
    ]
  },

  publicAudio: {
    rootDirectory: "public/audio",
    recursive: true,
    includeExtensions: [
      ".mp3",
      ".wav",
      ".aac",
      ".ogg",
      ".m4a"
    ],
    excludeDirectories: [
      "node_modules",
      ".git"
    ]
  },

  allPublicAssets: {
    rootDirectory: "public",
    recursive: true,
    excludeDirectories: [
      "node_modules",
      ".git"
    ],
    maxFileSizeBytes: 500 * 1024 * 1024
  }
};
