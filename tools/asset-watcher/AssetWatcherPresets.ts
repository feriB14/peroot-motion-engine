import type { AssetWatcherConfig } from "./AssetWatcherTypes";

export const ASSET_WATCHER_PRESETS: Record<
  string,
  AssetWatcherConfig
> = {
  publicAssets: {
    directories: ["public"],
    ignored: [
      "**/node_modules/**",
      "**/.git/**",
      "**/.DS_Store"
    ],
    ignoreInitial: true,
    awaitWriteFinish: true,
    debounceMs: 300
  },

  generatedImages: {
    directories: ["public/images/generated"],
    ignored: [
      "**/node_modules/**",
      "**/.git/**"
    ],
    ignoreInitial: true,
    awaitWriteFinish: true,
    debounceMs: 500
  },

  audioAssets: {
    directories: ["public/audio"],
    ignored: [
      "**/node_modules/**",
      "**/.git/**"
    ],
    ignoreInitial: true,
    awaitWriteFinish: true,
    debounceMs: 300
  }
};
