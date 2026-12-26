import type { AssetJob } from "./AssetJobTypes";

export type AssetRetryPolicy = {
  initialDelayMs?: number;
  maximumDelayMs?: number;
  multiplier?: number;
};

export function calculateRetryDelay(
  attempts: number,
  policy: AssetRetryPolicy = {}
): number {
  const initial = policy.initialDelayMs ?? 2000;
  const maximum = policy.maximumDelayMs ?? 60000;
  const multiplier = policy.multiplier ?? 2;

  return Math.min(
    maximum,
    initial * Math.pow(multiplier, Math.max(0, attempts - 1))
  );
}

export function canRetry(job: AssetJob): boolean {
  return job.attempts < job.maxAttempts;
}
