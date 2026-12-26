import type { DedupConfig } from "./DedupTypes";

export const DEDUP_PRESETS: Record<
  string,
  DedupConfig
> = {
  standard: {
    algorithm: "sha256",
    concurrency: 4,
    minimumSizeBytes: 1
  },

  largeFiles: {
    algorithm: "sha256",
    concurrency: 2,
    minimumSizeBytes: 1024 * 1024
  },

  lowMemory: {
    algorithm: "sha256",
    concurrency: 1,
    minimumSizeBytes: 1
  }
};
