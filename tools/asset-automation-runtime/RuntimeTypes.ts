import type { QueueConfig } from "../asset-operation-queue/QueueTypes";
import type { WorkerPoolConfig } from "../asset-worker-pool/WorkerPoolTypes";
import type { RetryConfig } from "../asset-retry/RetryTypes";
import type { OrchestratorConfig } from "../asset-queue-orchestrator/OrchestratorTypes";
import type { JobValidationConfig } from "../asset-job-validation/ValidationTypes";

export interface AssetRuntimeConfig {
  queue: QueueConfig;
  workerPool: WorkerPoolConfig;
  retry: RetryConfig;
  orchestrator: OrchestratorConfig;
  validation: JobValidationConfig;
}
