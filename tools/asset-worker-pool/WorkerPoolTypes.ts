export interface WorkerPoolConfig {
  maxConcurrent: number;
  stopOnError: boolean;
}

export interface WorkerExecutionResult {
  jobId: string;
  status: "completed" | "failed" | "skipped";
  message: string;
  startedAt: string;
  finishedAt: string;
}

export interface WorkerPoolSummary {
  processed: number;
  completed: number;
  failed: number;
  skipped: number;
  results: WorkerExecutionResult[];
}
