import type {
  QueueJob,
  QueueConfig,
  QueueSummary,
  AssetOperationType
} from "./QueueTypes";

import {
  createQueueJobId,
  sortQueueJobs
} from "./QueueUtils";

export class AssetOperationQueue {
  private jobs = new Map<string, QueueJob>();

  constructor(
    private config: QueueConfig
  ) {}

  enqueue(input: {
    type: AssetOperationType;
    assetId?: string;
    payload?: Record<string, unknown>;
    priority?: number;
    maxAttempts?: number;
  }): QueueJob {
    const now = new Date().toISOString();

    const job: QueueJob = {
      id: createQueueJobId(),
      type: input.type,
      assetId: input.assetId,
      payload: input.payload ?? {},
      priority: input.priority ?? 0,
      status: "pending",
      attempts: 0,
      maxAttempts:
        input.maxAttempts ?? this.config.defaultMaxAttempts,
      createdAt: now,
      updatedAt: now
    };

    this.jobs.set(job.id, job);

    return job;
  }

  get(id: string): QueueJob | undefined {
    return this.jobs.get(id);
  }

  getAll(): QueueJob[] {
    return sortQueueJobs(
      Array.from(this.jobs.values())
    );
  }

  getPending(): QueueJob[] {
    return this.getAll().filter(
      job => job.status === "pending"
    );
  }

  claimNext(): QueueJob | null {
    const activeCount = Array.from(
      this.jobs.values()
    ).filter(job => job.status === "processing").length;

    if (activeCount >= this.config.maxConcurrent) {
      return null;
    }

    const next = this.getPending()[0];

    if (!next) {
      return null;
    }

    next.status = "processing";
    next.attempts += 1;
    next.updatedAt = new Date().toISOString();

    return next;
  }

  complete(id: string): boolean {
    const job = this.jobs.get(id);

    if (!job || job.status !== "processing") {
      return false;
    }

    job.status = "completed";
    job.updatedAt = new Date().toISOString();
    job.error = undefined;

    return true;
  }

  fail(id: string, error: string): boolean {
    const job = this.jobs.get(id);

    if (!job || job.status !== "processing") {
      return false;
    }

    job.status = "failed";
    job.error = error;
    job.updatedAt = new Date().toISOString();

    return true;
  }

  retry(id: string): boolean {
    const job = this.jobs.get(id);

    if (
      !job ||
      job.status !== "failed" ||
      job.attempts >= job.maxAttempts
    ) {
      return false;
    }

    job.status = "pending";
    job.error = undefined;
    job.updatedAt = new Date().toISOString();

    return true;
  }

  cancel(id: string): boolean {
    const job = this.jobs.get(id);

    if (
      !job ||
      job.status === "completed" ||
      job.status === "processing"
    ) {
      return false;
    }

    job.status = "cancelled";
    job.updatedAt = new Date().toISOString();

    return true;
  }

  remove(id: string): boolean {
    const job = this.jobs.get(id);

    if (!job || job.status === "processing") {
      return false;
    }

    return this.jobs.delete(id);
  }

  getSummary(): QueueSummary {
    const jobs = Array.from(this.jobs.values());

    return {
      total: jobs.length,
      pending: jobs.filter(j => j.status === "pending").length,
      processing: jobs.filter(j => j.status === "processing").length,
      completed: jobs.filter(j => j.status === "completed").length,
      failed: jobs.filter(j => j.status === "failed").length,
      cancelled: jobs.filter(j => j.status === "cancelled").length
    };
  }
}
