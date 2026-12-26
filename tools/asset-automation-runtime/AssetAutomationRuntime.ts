import type {
  AssetRuntimeConfig
} from "./RuntimeTypes";

import { AssetOperationQueue } from "../asset-operation-queue/AssetOperationQueue";
import { AssetWorkerRegistry } from "../asset-worker-registry/AssetWorkerRegistry";
import { AssetWorkerPool } from "../asset-worker-pool/AssetWorkerPool";
import { AssetRetryManager } from "../asset-retry/AssetRetryManager";
import { AssetEventBus } from "../asset-event-bus/AssetEventBus";
import { AssetQueueOrchestrator } from "../asset-queue-orchestrator/AssetQueueOrchestrator";
import { AssetJobScheduler } from "../asset-job-scheduler/AssetJobScheduler";
import { AssetJobValidator } from "../asset-job-validation/AssetJobValidator";
import { AssetRuntimeHealth } from "../asset-runtime-health/AssetRuntimeHealth";
import { AssetShutdownManager } from "../asset-shutdown/ShutdownManager";
import { AssetQueuePersistence } from "../asset-queue-persistence/AssetQueuePersistence";

import type {
  AssetOperationType,
  QueueJob
} from "../asset-operation-queue/QueueTypes";

import type {
  AssetJobHandler
} from "../asset-job-handler/HandlerTypes";

export class AssetAutomationRuntime {
  readonly queue: AssetOperationQueue;
  readonly registry: AssetWorkerRegistry;
  readonly workerPool: AssetWorkerPool;
  readonly retry: AssetRetryManager;
  readonly events: AssetEventBus;
  readonly orchestrator: AssetQueueOrchestrator;
  readonly scheduler: AssetJobScheduler;
  readonly validator: AssetJobValidator;
  readonly health: AssetRuntimeHealth;
  readonly shutdown: AssetShutdownManager;
  readonly persistence: AssetQueuePersistence;

  private initialized = false;

  constructor(
    private config: AssetRuntimeConfig
  ) {
    this.queue = new AssetOperationQueue(config.queue);

    this.registry = new AssetWorkerRegistry();

    this.workerPool = new AssetWorkerPool(
      this.queue,
      this.registry,
      config.workerPool
    );

    this.retry = new AssetRetryManager(
      this.queue,
      config.retry
    );

    this.events = new AssetEventBus();

    this.orchestrator = new AssetQueueOrchestrator(
      this.queue,
      this.workerPool,
      this.retry,
      this.events,
      config.orchestrator
    );

    this.scheduler = new AssetJobScheduler(
      this.queue,
      this.events
    );

    this.validator = new AssetJobValidator(
      config.validation
    );

    this.health = new AssetRuntimeHealth();

    this.shutdown = new AssetShutdownManager();

    this.persistence = new AssetQueuePersistence();

    this.shutdown.register(
      "worker-pool",
      () => this.workerPool.stop()
    );

    this.shutdown.register(
      "runtime-health",
      () => this.health.report(
        "runtime",
        "healthy",
        "Runtime dihentikan secara tertib."
      )
    );
  }

  initialize(): void {
    if (this.initialized) {
      return;
    }

    this.health.report(
      "queue",
      "healthy",
      "Antrean pekerjaan tersedia."
    );

    this.health.report(
      "worker-registry",
      "healthy",
      "Registry worker tersedia."
    );

    this.health.report(
      "worker-pool",
      "healthy",
      "Worker pool tersedia."
    );

    this.initialized = true;
  }

  registerWorker(
    type: AssetOperationType,
    handler: AssetJobHandler
  ): void {
    this.registry.register(type, handler);
  }

  enqueue(input: {
    type: AssetOperationType;
    assetId?: string;
    payload?: Record<string, unknown>;
    priority?: number;
    maxAttempts?: number;
  }): QueueJob {
    const candidate: QueueJob = {
      id: "validation_candidate",
      type: input.type,
      assetId: input.assetId,
      payload: input.payload ?? {},
      priority: input.priority ?? 0,
      status: "pending",
      attempts: 0,
      maxAttempts:
        input.maxAttempts ??
        this.config.queue.defaultMaxAttempts,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const validation = this.validator.validate(candidate);

    if (!validation.valid) {
      throw new Error(
        validation.issues
          .map(issue => `${issue.field}: ${issue.message}`)
          .join("; ")
      );
    }

    const queued = this.queue.enqueue(input);

    void this.events.emit("job:queued", {
      jobId: queued.id,
      type: queued.type
    }).catch(error => {
      this.health.report(
        "event-bus",
        "degraded",
        error instanceof Error
          ? error.message
          : String(error)
      );
    });

    return queued;
  }

  async runOnce() {
    if (!this.initialized) {
      throw new Error(
        "Runtime belum diinisialisasi. Panggil initialize() terlebih dahulu."
      );
    }

    if (this.shutdown.getState() !== "running") {
      throw new Error("Runtime sedang dihentikan atau sudah berhenti.");
    }

    this.health.report(
      "worker-pool",
      "healthy",
      "Worker pool sedang menjalankan pekerjaan."
    );

    try {
      return await this.orchestrator.runOnce();
    } finally {
      const summary = this.queue.getSummary();

      this.health.report(
        "queue",
        summary.failed > 0 ? "degraded" : "healthy",
        `Pending: ${summary.pending}, completed: ${summary.completed}, failed: ${summary.failed}.`
      );
    }
  }

  async saveQueue(destination: string) {
    return this.persistence.save(
      this.queue.getAll(),
      destination
    );
  }

  getHealth() {
    return this.health.getReport();
  }

  async stop() {
    return this.shutdown.shutdown();
  }
}
