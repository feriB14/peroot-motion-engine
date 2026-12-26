import type { StorageConfig } from "./StorageTypes";

export const STORAGE_PRESETS: Record<
  string,
  StorageConfig
> = {
  default: {
    rootDirectory: "data/assets",
    projectDirectory: "projects",
    createDirectories: true
  },

  production: {
    rootDirectory: "data/production-assets",
    projectDirectory: "projects",
    createDirectories: true
  },

  temporary: {
    rootDirectory: "data/temp-assets",
    projectDirectory: "projects",
    createDirectories: true
  }
};
