import type { RetryConfig } from "./RetryTypes";

export const RETRY_PRESETS: Record<string, RetryConfig> = {
  standard: {
    baseDelayMs: 3000,
    maxDelayMs: 60000,
    multiplier: 2
  },

  cautious: {
    baseDelayMs: 10000,
    maxDelayMs: 300000,
    multiplier: 2
  },

  fast: {
    baseDelayMs: 1000,
    maxDelayMs: 15000,
    multiplier: 1.5
  }
};
