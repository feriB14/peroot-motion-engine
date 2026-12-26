import type { RetryConfig } from "./RetryTypes";

export function calculateRetryDelay(
  attempts: number,
  config: RetryConfig
): number {
  const exponent = Math.max(0, attempts - 1);

  return Math.min(
    config.maxDelayMs,
    config.baseDelayMs *
      Math.pow(config.multiplier, exponent)
  );
}
