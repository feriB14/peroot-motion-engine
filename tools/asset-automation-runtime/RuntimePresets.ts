import type { AssetRuntimeConfig } from "./RuntimeTypes";

export const RUNTIME_PRESETS: Record<
  string,
  AssetRuntimeConfig
> = {
  android: {
    queue: {
      maxConcurrent: 1,
      defaultMaxAttempts: 2,
      retryDelayMs: 5000
    },

    workerPool: {
      maxConcurrent: 1,
      stopOnError: false
    },

    retry: {
      baseDelayMs: 5000,
      maxDelayMs: 60000,
      multiplier: 2
    },

    orchestrator: {
      maxBatchesPerRun: 5,
      retryFailedJobs: true
    },

    validation: {
      allowedTypes: [
        "checksum",
        "thumbnail",
        "conversion",
        "quarantine",
        "package",
        "backup",
        "custom"
      ],
      maxPayloadBytes: 1024 * 1024,
      maxAttempts: 5
    }
  },

  cloud: {
    queue: {
      maxConcurrent: 4,
      defaultMaxAttempts: 3,
      retryDelayMs: 3000
    },

    workerPool: {
      maxConcurrent: 4,
      stopOnError: false
    },

    retry: {
      baseDelayMs: 3000,
      maxDelayMs: 120000,
      multiplier: 2
    },

    orchestrator: {
      maxBatchesPerRun: 20,
      retryFailedJobs: true
    },

    validation: {
      allowedTypes: [
        "checksum",
        "thumbnail",
        "conversion",
        "quarantine",
        "package",
        "backup",
        "custom"
      ],
      maxPayloadBytes: 5 * 1024 * 1024,
      maxAttempts: 10
    }
  }
};
