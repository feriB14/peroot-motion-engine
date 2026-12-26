import type { AssetJobInput, AssetJobProcessor } from "./AssetJobTypes";
import { AssetJobQueue } from "./AssetJobQueue";
import { AssetJobPersistence } from "./AssetJobPersistence";
import { AssetWorker } from "./AssetWorker";
import { AssetWorkerPool } from "./AssetWorkerPool";
import { AssetJobScheduler } from "./AssetJobScheduler";
import { recoverInterruptedJobs } from "./AssetJobRecovery";
import { AssetAutomationEvents } from "./AssetAutomationEvents";

export type AssetAutomationConfig = {
  persistencePath: string;
  intervalMs?: number;
  concurrency?: number;
  batchSize?: number;
};

export class AssetAutomationEngine {
  readonly queue = new AssetJobQueue();
  readonly events = new AssetAutomationEvents();

  private persistence: AssetJobPersistence;
  private worker: AssetWorker;
  private pool: AssetWorkerPool;
  private scheduler: AssetJobScheduler;
  private initialized = false;

  constructor(config: AssetAutomationConfig) {
    this.persistence = new AssetJobPersistence(
      config.persistencePath
    );

    this.worker = new AssetWorker(this.queue, {
      onJobStart: (job) => {
        this.events.emit({ type: "job-started", job });
      },
      onJobComplete: (result) => {
        this.events.emit({ type: "job-finished", result });
        void this.persistence.save(this.queue);
      },
    });

    this.pool = new AssetWorkerPool(
      this.worker,
      config.concurrency ?? 1
    );

    this.scheduler = new AssetJobScheduler({
      intervalMs: config.intervalMs,
      onTick: async () => {
        await this.pool.runBatch(config.batchSize ?? 10);
        await this.persistence.save(this.queue);
      },
      onError: (error) => {
        this.events.emit({
          type: "scheduler-error",
          message: error.message,
        });
      },
    });
  }

  registerProcessor(
    type: Parameters<AssetWorker["register"]>[0],
    processor: AssetJobProcessor
  ): void {
    this.worker.register(type, processor);
  }

  async initialize(): Promise<void> {
    if (this.initialized) return;

    await this.persistence.restore(this.queue);

    const report = recoverInterruptedJobs(this.queue);

    this.initialized = true;

    this.events.emit({
      type: "queue-restored",
      count: report.recovered,
    });

    await this.persistence.save(this.queue);
  }

  async enqueue(input: AssetJobInput) {
    if (!this.initialized) {
      throw new Error("Panggil initialize() sebelum enqueue().");
    }

    const job = this.queue.enqueue(input);

    this.events.emit({
      type: "job-enqueued",
      job,
    });

    await this.persistence.save(this.queue);
    return job;
  }

  start(): void {
    if (!this.initialized) {
      throw new Error("Panggil initialize() sebelum start().");
    }

    this.scheduler.start();
  }

  stop(): void {
    this.scheduler.stop();
  }

  async runOnce() {
    const result = await this.pool.runBatch(1);
    await this.persistence.save(this.queue);
    return result[0];
  }

  async save(): Promise<void> {
    await this.persistence.save(this.queue);
  }

  getStatus() {
    return {
      schedulerRunning: this.scheduler.isRunning(),
      activeWorkers: this.pool.getActiveCount(),
      queue: this.queue.getStatistics(),
    };
  }
}
