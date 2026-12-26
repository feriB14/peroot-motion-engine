import type { AssetOperationQueue } from "../asset-operation-queue/AssetOperationQueue";
import type { AssetWorkerPool } from "../asset-worker-pool/AssetWorkerPool";
import type { AssetRetryManager } from "../asset-retry/AssetRetryManager";
import type { AssetEventBus } from "../asset-event-bus/AssetEventBus";

import type {
  OrchestratorConfig,
  OrchestratorResult
} from "./OrchestratorTypes";

export class AssetQueueOrchestrator {
  private running = false;

  constructor(
    private queue: AssetOperationQueue,
    private pool: AssetWorkerPool,
    private retry: AssetRetryManager,
    private events: AssetEventBus,
    private config: OrchestratorConfig
  ) {}

  private async emitSafely(
    name: Parameters<AssetEventBus["emit"]>[0],
    payload: unknown
  ): Promise<void> {
    try {
      await this.events.emit(name, payload);
    } catch {
      // Kegagalan listener tidak boleh menghentikan antrean.
    }
  }

  async runOnce(): Promise<OrchestratorResult> {
    if (this.running) {
      throw new Error("Orchestrator sedang berjalan.");
    }

    this.running = true;

    const startedAt = new Date().toISOString();

    let processed = 0;
    let completed = 0;
    let failed = 0;
    let skipped = 0;
    let retried = 0;

    try {
      const retryIds = this.retry.processDueRetries();
      retried = retryIds.length;

      for (const id of retryIds) {
        await this.emitSafely("job:retry", { jobId: id });
      }

      const batches = Math.max(
        1,
        this.config.maxBatchesPerRun
      );

      for (let index = 0; index < batches; index++) {
        const result = await this.pool.runOnce();

        processed += result.processed;
        completed += result.completed;
        failed += result.failed;
        skipped += result.skipped;

        for (const item of result.results) {
          const job = this.queue.get(item.jobId);

          if (item.status === "completed") {
            await this.emitSafely("job:completed", {
              jobId: item.jobId,
              message: item.message
            });
          } else if (item.status === "failed") {
            await this.emitSafely("job:failed", {
              jobId: item.jobId,
              message: item.message
            });

            if (
              this.config.retryFailedJobs &&
              job
            ) {
              this.retry.registerFailure(
                item.jobId,
                item.message
              );
            }
          }
        }

        if (result.processed === 0) {
          break;
        }
      }
    } finally {
      this.running = false;
    }

    return {
      processed,
      completed,
      failed,
      skipped,
      retried,
      startedAt,
      finishedAt: new Date().toISOString()
    };
  }

  isRunning(): boolean {
    return this.running;
  }
}
