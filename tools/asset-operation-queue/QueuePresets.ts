import type { QueueConfig } from "./QueueTypes";

export const QUEUE_PRESETS: Record<string, QueueConfig> = {
  standard: {
    maxConcurrent: 2,
    defaultMaxAttempts: 3,
    retryDelayMs: 3000
  },

  lowMemory: {
    maxConcurrent: 1,
    defaultMaxAttempts: 2,
    retryDelayMs: 5000
  },

  highPerformance: {
    maxConcurrent: 4,
    defaultMaxAttempts: 5,
    retryDelayMs: 1000
  }
};
