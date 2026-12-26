import type { AssetOperationQueue } from "../asset-operation-queue/AssetOperationQueue";

import type {
  RetryConfig,
  RetryRecord
} from "./RetryTypes";

import {
  calculateRetryDelay
} from "./RetryUtils";

export class AssetRetryManager {
  private records = new Map<string, RetryRecord>();

  constructor(
    private queue: AssetOperationQueue,
    private config: RetryConfig
  ) {}

  registerFailure(
    jobId: string,
    error: string,
    now = Date.now()
  ): RetryRecord | null {
    const job = this.queue.get(jobId);

    if (
      !job ||
      job.status !== "failed" ||
      job.attempts >= job.maxAttempts
    ) {
      return null;
    }

    const delay = calculateRetryDelay(
      job.attempts,
      this.config
    );

    const record: RetryRecord = {
      jobId,
      attempts: job.attempts,
      nextRetryAt: now + delay,
      lastError: error,
      createdAt: new Date(now).toISOString()
    };

    this.records.set(jobId, record);

    return record;
  }

  processDueRetries(
    now = Date.now()
  ): string[] {
    const retried: string[] = [];

    for (const [jobId, record] of this.records) {
      if (record.nextRetryAt > now) {
        continue;
      }

      if (this.queue.retry(jobId)) {
        retried.push(jobId);
        this.records.delete(jobId);
      } else {
        const job = this.queue.get(jobId);

        if (
          !job ||
          job.status !== "failed" ||
          job.attempts >= job.maxAttempts
        ) {
          this.records.delete(jobId);
        }
      }
    }

    return retried;
  }

  getRecord(jobId: string): RetryRecord | undefined {
    return this.records.get(jobId);
  }

  getAll(): RetryRecord[] {
    return Array.from(this.records.values());
  }

  remove(jobId: string): boolean {
    return this.records.delete(jobId);
  }

  clear(): void {
    this.records.clear();
  }
}
