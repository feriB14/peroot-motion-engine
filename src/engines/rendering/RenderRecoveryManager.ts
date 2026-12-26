export type RecoveryStatus =
  | "pending"
  | "retrying"
  | "recovered"
  | "exhausted"
  | "abandoned";

export interface RenderRecoveryPolicy {
  maxAttempts: number;
  initialDelayMs: number;
  maxDelayMs: number;
  backoffMultiplier: number;
}

export interface RenderRecoveryRecord {
  jobId: string;
  attempts: number;
  status: RecoveryStatus;
  nextRetryAt?: number;
  lastError?: string;
  createdAt: number;
  updatedAt: number;
  history: Array<{
    attempt: number;
    timestamp: number;
    error: string;
  }>;
}

const DEFAULT_POLICY: RenderRecoveryPolicy = {
  maxAttempts: 3,
  initialDelayMs: 2000,
  maxDelayMs: 60000,
  backoffMultiplier: 2,
};

export class RenderRecoveryManager {
  private records = new Map<string, RenderRecoveryRecord>();

  constructor(
    private readonly policy: RenderRecoveryPolicy = DEFAULT_POLICY
  ) {
    if (
      policy.maxAttempts < 1 ||
      policy.initialDelayMs < 0 ||
      policy.maxDelayMs < policy.initialDelayMs ||
      policy.backoffMultiplier < 1
    ) {
      throw new Error("Invalid render recovery policy.");
    }
  }

  recordFailure(jobId: string, error: string): RenderRecoveryRecord {
    const now = Date.now();
    const previous = this.records.get(jobId);

    const attempts = (previous?.attempts ?? 0) + 1;
    const exhausted = attempts >= this.policy.maxAttempts;

    const delay = Math.min(
      this.policy.initialDelayMs *
        Math.pow(this.policy.backoffMultiplier, attempts - 1),
      this.policy.maxDelayMs
    );

    const record: RenderRecoveryRecord = {
      jobId,
      attempts,
      status: exhausted ? "exhausted" : "pending",
      ...(exhausted ? {} : { nextRetryAt: now + delay }),
      lastError: error,
      createdAt: previous?.createdAt ?? now,
      updatedAt: now,
      history: [
        ...(previous?.history ?? []),
        { attempt: attempts, timestamp: now, error },
      ],
    };

    this.records.set(jobId, record);
    return this.clone(record);
  }

  beginRetry(jobId: string): RenderRecoveryRecord {
    const record = this.require(jobId);

    if (record.status !== "pending" || !record.nextRetryAt) {
      throw new Error(`Job is not eligible for retry: ${jobId}`);
    }

    if (Date.now() < record.nextRetryAt) {
      throw new Error(`Retry delay has not elapsed: ${jobId}`);
    }

    record.status = "retrying";
    record.updatedAt = Date.now();

    return this.clone(record);
  }

  markRecovered(jobId: string): RenderRecoveryRecord {
    const record = this.require(jobId);

    if (record.status !== "retrying") {
      throw new Error(`Job is not being retried: ${jobId}`);
    }

    record.status = "recovered";
    record.nextRetryAt = undefined;
    record.updatedAt = Date.now();

    return this.clone(record);
  }

  abandon(jobId: string): boolean {
    const record = this.records.get(jobId);
    if (!record) return false;

    record.status = "abandoned";
    record.nextRetryAt = undefined;
    record.updatedAt = Date.now();

    return true;
  }

  get(jobId: string): RenderRecoveryRecord | undefined {
    const record = this.records.get(jobId);
    return record ? this.clone(record) : undefined;
  }

  getReadyRetries(now = Date.now()): RenderRecoveryRecord[] {
    return Array.from(this.records.values())
      .filter(
        record =>
          record.status === "pending" &&
          record.nextRetryAt !== undefined &&
          record.nextRetryAt <= now
      )
      .map(record => this.clone(record));
  }

  getAll(): RenderRecoveryRecord[] {
    return Array.from(this.records.values()).map(record =>
      this.clone(record)
    );
  }

  remove(jobId: string): boolean {
    return this.records.delete(jobId);
  }

  private require(jobId: string): RenderRecoveryRecord {
    const record = this.records.get(jobId);

    if (!record) {
      throw new Error(`Recovery record not found: ${jobId}`);
    }

    return record;
  }

  private clone(record: RenderRecoveryRecord): RenderRecoveryRecord {
    return {
      ...record,
      history: record.history.map(item => ({ ...item })),
    };
  }
}
