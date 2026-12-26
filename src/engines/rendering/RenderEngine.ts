import type {
  RenderJobInput,
  RenderJob,
  RenderResult,
  RenderAdapter,
} from "./RenderTypes";

import { validateRenderInput } from "./RenderValidator";
import { RenderJobQueue } from "./RenderJobQueue";
import { RenderCancellationRegistry } from "./RenderCancellation";
import { RenderExecutor } from "./RenderExecutor";
import { RemotionRenderAdapter } from "./RemotionRenderAdapter";
import { createRenderReport } from "./RenderReport";

export class RenderEngine {
  readonly queue = new RenderJobQueue();
  readonly cancellations = new RenderCancellationRegistry();

  private executor: RenderExecutor;
  private running = false;

  constructor(adapter: RenderAdapter = new RemotionRenderAdapter()) {
    this.executor = new RenderExecutor(
      this.queue,
      adapter,
      this.cancellations
    );
  }

  enqueue(input: RenderJobInput): RenderJob {
    const validation = validateRenderInput(input);

    if (!validation.valid) {
      throw new Error(validation.errors.join(" "));
    }

    return this.queue.enqueue(input);
  }

  async runNext(): Promise<RenderResult | null> {
    if (this.running) return null;

    const job = this.queue.claimNext();

    if (!job) return null;

    this.running = true;

    try {
      return await this.executor.execute(job);
    } finally {
      this.running = false;
    }
  }

  async runAll(): Promise<RenderResult[]> {
    const results: RenderResult[] = [];

    while (!this.running) {
      const result = await this.runNext();

      if (!result) break;

      results.push(result);
    }

    return results;
  }

  cancel(jobId: string): boolean {
    const job = this.queue.get(jobId);

    if (!job) return false;

    if (job.status === "queued") {
      this.queue.finish(
        jobId,
        "cancelled",
        "Dibatalkan sebelum render dimulai."
      );

      return true;
    }

    if (job.status === "rendering") {
      return this.cancellations.cancel(jobId);
    }

    return false;
  }

  getJob(jobId: string): RenderJob | undefined {
    return this.queue.get(jobId);
  }

  getJobs(): RenderJob[] {
    return this.queue.list();
  }

  getReport(jobId: string) {
    const job = this.queue.get(jobId);

    return job ? createRenderReport(job) : null;
  }
}
