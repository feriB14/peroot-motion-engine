import type { AssetOperationQueue } from "../asset-operation-queue/AssetOperationQueue";
import type { AssetEventBus } from "../asset-event-bus/AssetEventBus";

import type {
  ScheduledJob,
  ScheduledJobInput,
  SchedulerRunResult
} from "./JobSchedulerTypes";

import {
  isScheduledJobDue,
  validateScheduledJob
} from "./SchedulerUtils";

export class AssetJobScheduler {
  private jobs = new Map<string, ScheduledJob>();

  constructor(
    private queue: AssetOperationQueue,
    private events?: AssetEventBus
  ) {}

  add(input: ScheduledJobInput): ScheduledJob {
    if (this.jobs.has(input.id)) {
      throw new Error(`Jadwal sudah ada: ${input.id}`);
    }

    const job: ScheduledJob = {
      ...input,
      enabled: true,
      executions: 0,
      createdAt: new Date().toISOString()
    };

    if (!validateScheduledJob(job)) {
      throw new Error("Konfigurasi jadwal tidak valid.");
    }

    this.jobs.set(job.id, job);

    return job;
  }

  remove(id: string): boolean {
    return this.jobs.delete(id);
  }

  enable(id: string): boolean {
    const job = this.jobs.get(id);

    if (!job) return false;

    job.enabled = true;
    return true;
  }

  disable(id: string): boolean {
    const job = this.jobs.get(id);

    if (!job) return false;

    job.enabled = false;
    return true;
  }

  get(id: string): ScheduledJob | undefined {
    return this.jobs.get(id);
  }

  getAll(): ScheduledJob[] {
    return Array.from(this.jobs.values());
  }

  private async emitSafely(
    name: Parameters<AssetEventBus["emit"]>[0],
    payload: unknown
  ): Promise<void> {
    try {
      await this.events?.emit(name, payload);
    } catch {
      // Kegagalan listener tidak boleh menggagalkan scheduler.
    }
  }

  async runDue(
    now = Date.now()
  ): Promise<SchedulerRunResult> {
    const dueJobs = this.getAll().filter(
      job => isScheduledJobDue(job, now)
    );

    const result: SchedulerRunResult = {
      due: dueJobs.length,
      queued: 0,
      failed: 0,
      jobIds: []
    };

    for (const job of dueJobs) {
      try {
        const queued = this.queue.enqueue({
          type: job.type,
          assetId: job.assetId,
          payload: job.payload,
          priority: job.priority
        });

        job.executions += 1;
        job.lastExecutedAt = new Date(now).toISOString();

        if (job.repeatIntervalMs) {
          job.executeAt = new Date(
            now + job.repeatIntervalMs
          ).toISOString();
        } else {
          job.enabled = false;
        }

        result.queued += 1;
        result.jobIds.push(queued.id);

        await this.emitSafely("job:queued", {
          jobId: queued.id,
          scheduledId: job.id
        });

        await this.emitSafely("scheduler:triggered", {
          scheduledId: job.id
        });
      } catch {
        result.failed += 1;
      }
    }

    return result;
  }
}
