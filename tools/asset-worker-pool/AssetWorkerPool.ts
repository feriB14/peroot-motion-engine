import type { AssetOperationQueue } from "../asset-operation-queue/AssetOperationQueue";
import type { AssetWorkerRegistry } from "../asset-worker-registry/AssetWorkerRegistry";

import type {
  WorkerPoolConfig,
  WorkerPoolSummary,
  WorkerExecutionResult
} from "./WorkerPoolTypes";

import {
  createExecutionResult
} from "./WorkerPoolUtils";

export class AssetWorkerPool {
  private running = false;

  constructor(
    private queue: AssetOperationQueue,
    private registry: AssetWorkerRegistry,
    private config: WorkerPoolConfig
  ) {}

  async runOnce(): Promise<WorkerPoolSummary> {
    const results: WorkerExecutionResult[] = [];

    const count = Math.max(
      1,
      Math.floor(this.config.maxConcurrent)
    );

    const workers = Array.from(
      { length: count },
      () => this.processOne()
    );

    const completed = await Promise.all(workers);

    for (const result of completed) {
      if (result) {
        results.push(result);
      }
    }

    return {
      processed: results.length,
      completed: results.filter(r => r.status === "completed").length,
      failed: results.filter(r => r.status === "failed").length,
      skipped: results.filter(r => r.status === "skipped").length,
      results
    };
  }

  private async processOne(): Promise<
    WorkerExecutionResult | null
  > {
    const job = this.queue.claimNext();

    if (!job) {
      return null;
    }

    const startedAt = new Date().toISOString();
    const handler = this.registry.getHandler(job.type);

    if (!handler) {
      const message = `Worker tidak tersedia untuk tipe ${job.type}.`;

      this.queue.fail(job.id, message);

      return createExecutionResult(
        job.id,
        "failed",
        message,
        startedAt
      );
    }

    try {
      const result = await handler({
        job
      });

      if (!result.success) {
        const message = result.message ?? "Pekerjaan gagal.";

        this.queue.fail(job.id, message);

        return createExecutionResult(
          job.id,
          "failed",
          message,
          startedAt
        );
      }

      this.queue.complete(job.id);

      return createExecutionResult(
        job.id,
        "completed",
        result.message ?? "Pekerjaan selesai.",
        startedAt
      );
    } catch (error) {
      const message = error instanceof Error
        ? error.message
        : String(error);

      this.queue.fail(job.id, message);

      return createExecutionResult(
        job.id,
        "failed",
        message,
        startedAt
      );
    }
  }

  async runBatch(
    maxBatches = 1
  ): Promise<WorkerPoolSummary> {
    const allResults: WorkerExecutionResult[] = [];

    for (
      let index = 0;
      index < Math.max(1, maxBatches);
      index++
    ) {
      const result = await this.runOnce();

      allResults.push(...result.results);

      if (result.processed === 0) {
        break;
      }

      if (
        this.config.stopOnError &&
        result.failed > 0
      ) {
        break;
      }
    }

    return {
      processed: allResults.length,
      completed: allResults.filter(r => r.status === "completed").length,
      failed: allResults.filter(r => r.status === "failed").length,
      skipped: allResults.filter(r => r.status === "skipped").length,
      results: allResults
    };
  }

  start(): void {
    this.running = true;
  }

  stop(): void {
    this.running = false;
  }

  isRunning(): boolean {
    return this.running;
  }
}
