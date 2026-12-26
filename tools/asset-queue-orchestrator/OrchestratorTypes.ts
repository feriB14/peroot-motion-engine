export interface OrchestratorConfig {
  maxBatchesPerRun: number;
  retryFailedJobs: boolean;
}

export interface OrchestratorResult {
  processed: number;
  completed: number;
  failed: number;
  skipped: number;
  retried: number;
  startedAt: string;
  finishedAt: string;
}
