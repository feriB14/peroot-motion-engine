import type {
  AssetAutomationConfig
} from "./AssetAutomationTypes";

export const ASSET_AUTOMATION_PRESETS: Record<
  string,
  AssetAutomationConfig
> = {
  publicAssets: {
    scanner: {
      rootDirectory: "public",
      recursive: true,
      excludeDirectories: [
        "node_modules",
        ".git"
      ],
      maxFileSizeBytes: 500 * 1024 * 1024
    },

    watcher: {
      directories: ["public"],
      ignored: [
        "**/node_modules/**",
        "**/.git/**"
      ],
      ignoreInitial: true,
      awaitWriteFinish: true
    },

    sync: {
      rootDirectory: "public",
      autoRegister: true,
      removeMissing: true
    },

    initialScan: true
  }
};
