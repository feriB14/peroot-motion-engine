import type { WorkerExecutionResult } from "./WorkerPoolTypes";

export function createExecutionResult(
  jobId: string,
  status: WorkerExecutionResult["status"],
  message: string,
  startedAt: string
): WorkerExecutionResult {
  return {
    jobId,
    status,
    message,
    startedAt,
    finishedAt: new Date().toISOString()
  };
}
