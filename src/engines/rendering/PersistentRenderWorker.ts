import type { PersistentRenderService } from "./PersistentRenderService";

export type RenderJobHandler<T> = (job: T) => Promise<unknown>;

export type RenderWorkerResult<T> =
  | { status: "completed"; job: T }
  | { status: "failed"; job: T; error: string }
  | { status: "idle" };

export interface PersistentRenderWorkerOptions {
  concurrency?: number;
}

export class PersistentRenderWorker<T extends { id: string }> {
  private stopped = false;
  private running = false;

  constructor(
    private readonly service: PersistentRenderService<T>,
    private readonly renderJob: RenderJobHandler<T>,
    private readonly options: PersistentRenderWorkerOptions = {}
  ) {}

  async initialize(): Promise<T[]> {
    return this.service.initialize();
  }

  stop(): void {
    this.stopped = true;
  }

  resume(): void {
    this.stopped = false;
  }

  isRunning(): boolean {
    return this.running;
  }

  async processNext(): Promise<RenderWorkerResult<T>> {
    if (this.stopped) return { status: "idle" };

    const jobs = this.service.getAll();

    for (const candidate of jobs) {
      if (this.stopped) break;

      const job = await this.service.start(candidate.id);
      if (!job) continue;

      try {
        await this.renderJob(job);
        await this.service.complete(job.id);
        return { status: "completed", job };
      } catch (error) {
        const message =
          error instanceof Error ? error.message : String(error);

        await this.service.fail(job.id, message);
        return { status: "failed", job, error: message };
      }
    }

    return { status: "idle" };
  }

  async processBatch(): Promise<RenderWorkerResult<T>[]> {
    if (this.running) {
      throw new Error("Render worker is already running");
    }

    this.running = true;
    this.stopped = false;

    const concurrency = Math.max(
      1,
      Math.floor(this.options.concurrency ?? 1)
    );

    const results: RenderWorkerResult<T>[] = [];

    try {
      const workers = Array.from(
        { length: concurrency },
        async () => {
          while (!this.stopped) {
            const result = await this.processNext();

            if (result.status === "idle") break;

            results.push(result);
          }
        }
      );

      await Promise.all(workers);
      await this.service.flush();

      return results;
    } finally {
      this.running = false;
    }
  }

  async processUntilIdle(
    maxJobs = Number.POSITIVE_INFINITY
  ): Promise<RenderWorkerResult<T>[]> {
    const results: RenderWorkerResult<T>[] = [];
    let processed = 0;

    while (!this.stopped && processed < maxJobs) {
      const result = await this.processNext();

      if (result.status === "idle") break;

      results.push(result);
      processed++;
    }

    await this.service.flush();
    return results;
  }
}

export function createPersistentRenderWorker<T extends { id: string }>(
  service: PersistentRenderService<T>,
  renderJob: RenderJobHandler<T>,
  options: PersistentRenderWorkerOptions = {}
): PersistentRenderWorker<T> {
  return new PersistentRenderWorker(service, renderJob, options);
}
