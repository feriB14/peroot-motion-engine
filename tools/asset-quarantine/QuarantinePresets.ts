import type { QuarantineConfig } from "./QuarantineTypes";

export const QUARANTINE_PRESETS: Record<
  string,
  QuarantineConfig
> = {
  standard: {
    quarantineDirectory: "data/quarantine",
    preserveDirectoryStructure: true,
    preventOverwrite: true
  },

  isolated: {
    quarantineDirectory: "data/isolated-assets",
    preserveDirectoryStructure: false,
    preventOverwrite: true
  }
};
