export const INTEGRITY_PRESETS = {
  standard: {
    algorithm: "sha256" as const,
    concurrency: 3
  },

  lowMemory: {
    algorithm: "sha256" as const,
    concurrency: 1
  },

  largeProject: {
    algorithm: "sha256" as const,
    concurrency: 4
  }
};
