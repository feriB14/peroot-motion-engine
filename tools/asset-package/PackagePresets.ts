import type { PackageConfig } from "./PackageTypes";

export const PACKAGE_PRESETS: Record<
  string,
  Partial<PackageConfig>
> = {
  cloudRendering: {
    outputDirectory: "data/packages/cloud",
    overwrite: false
  },

  projectArchive: {
    outputDirectory: "data/packages/projects",
    overwrite: false
  },

  temporaryRender: {
    outputDirectory: "data/packages/temp",
    overwrite: true
  }
};
