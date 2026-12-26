import type {
  AssetJob,
  AssetJobProcessor,
  AssetJobResult,
} from "./AssetJobTypes";
import type { AssetJobQueue } from "./AssetJobQueue";
import {
  calculateRetryDelay,
  canRetry,
  type AssetRetryPolicy,
} from "./AssetJobRetry";

export type AssetWorkerOptions = {
  retry?: AssetRetryPolicy;
  onJobStart?: (job: AssetJob) => void;
  onJobComplete?: (result: AssetJobResult) => void;
};

export class AssetWorker {
  private processors = new Map<string, AssetJobProcessor>();

  constructor(
    private readonly queue: AssetJobQueue,
    private readonly options: AssetWorkerOptions = {}
  ) {}

  register(
    type: AssetJob["type"],
    processor: AssetJobProcessor
  ): void {
    this.processors.set(type, processor);
  }

  async runOnce(): Promise<AssetJobResult | undefined> {
    const job = this.queue.claimNext();
    if (!job) return undefined;

    const startedAt = Date.now();
    this.options.onJobStart?.(job);

    try {
      const processor = this.processors.get(job.type);

      if (!processor) {
        throw new Error(`Processor belum terdaftar: ${job.type}`);
      }

      await processor(job);

      const completed = this.queue.update(job.id, {
        status: "completed",
        completedAt: Date.now(),
        error: undefined,
      });

      const result: AssetJobResult = {
        jobId: completed.id,
        status: "completed",
        durationMs: Date.now() - startedAt,
      };

      this.options.onJobComplete?.(result);
      return result;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error);

      const retry = canRetry(job);

      const updated = this.queue.update(job.id, {
        status: retry ? "pending" : "failed",
        scheduledAt: retry
          ? Date.now() + calculateRetryDelay(
              job.attempts,
              this.options.retry
            )
          : job.scheduledAt,
        error: message,
      });

      const result: AssetJobResult = {
        jobId: updated.id,
        status: updated.status,
        error: message,
        durationMs: Date.now() - startedAt,
      };

      this.options.onJobComplete?.(result);
      return result;
    }
  }

  async runBatch(maxJobs = 10): Promise<AssetJobResult[]> {
    const results: AssetJobResult[] = [];

    for (let index = 0; index < maxJobs; index++) {
      const result = await this.runOnce();
      if (!result) break;
      results.push(result);
    }

    return results;
  }
}
