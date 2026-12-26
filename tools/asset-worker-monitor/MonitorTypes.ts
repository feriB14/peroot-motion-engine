export interface WorkerMetric {
  workerId: string;
  startedAt: string;
  finishedAt?: string;
  durationMs?: number;
  status: "running" | "completed" | "failed";
  jobId?: string;
  error?: string;
}

export interface WorkerMonitorSummary {
  totalRuns: number;
  running: number;
  completed: number;
  failed: number;
  averageDurationMs: number;
  metrics: WorkerMetric[];
}
