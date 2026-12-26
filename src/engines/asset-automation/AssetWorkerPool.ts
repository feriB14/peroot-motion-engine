import type { AssetJobResult } from "./AssetJobTypes";
import type { AssetWorker } from "./AssetWorker";

export class AssetWorkerPool {
  private active = 0;

  constructor(
    private readonly worker: AssetWorker,
    private readonly concurrency = 1
  ) {}

  async runBatch(maxJobs = 20): Promise<AssetJobResult[]> {
    const limit = Math.max(
      1,
      Math.floor(this.concurrency)
    );

    const results: AssetJobResult[] = [];
    let started = 0;

    const runWorker = async () => {
      while (started < maxJobs) {
        started++;

        this.active++;

        try {
          const result = await this.worker.runOnce();
          if (!result) return;
          results.push(result);
        } finally {
          this.active--;
        }
      }
    };

    await Promise.all(
      Array.from(
        { length: Math.min(limit, maxJobs) },
        () => runWorker()
      )
    );

    return results;
  }

  getActiveCount(): number {
    return this.active;
  }
}
