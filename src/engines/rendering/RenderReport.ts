import type {
  RenderJob,
  RenderResult,
} from "./RenderTypes";

export const createRenderResult = (
  job: RenderJob
): RenderResult => ({
  jobId: job.id,
  status:
    job.status === "completed"
      ? "completed"
      : job.status === "cancelled"
        ? "cancelled"
        : "failed",
  outputLocation: job.input.outputLocation,
  durationMs: Math.max(
    0,
    (job.finishedAt ?? Date.now()) -
      (job.startedAt ?? job.createdAt)
  ),
  error: job.error,
});

export const createRenderReport = (job: RenderJob) => ({
  ...createRenderResult(job),
  compositionId: job.input.compositionId,
  createdAt: new Date(job.createdAt).toISOString(),
  startedAt: job.startedAt
    ? new Date(job.startedAt).toISOString()
    : null,
  finishedAt: job.finishedAt
    ? new Date(job.finishedAt).toISOString()
    : null,
  progress: job.progress,
});
