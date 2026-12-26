export interface RetryConfig {
  baseDelayMs: number;
  maxDelayMs: number;
  multiplier: number;
}

export interface RetryRecord {
  jobId: string;
  attempts: number;
  nextRetryAt: number;
  lastError: string;
  createdAt: string;
}
