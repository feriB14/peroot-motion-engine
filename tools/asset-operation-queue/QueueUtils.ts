import type {
  QueueJob,
  QueueStatus
} from "./QueueTypes";

export function createQueueJobId(): string {
  return `job_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 9)}`;
}

export function sortQueueJobs(
  jobs: QueueJob[]
): QueueJob[] {
  return [...jobs].sort((a, b) => {
    if (a.priority !== b.priority) {
      return b.priority - a.priority;
    }

    return a.createdAt.localeCompare(b.createdAt);
  });
}

export function countQueueStatus(
  jobs: QueueJob[],
  status: QueueStatus
): number {
  return jobs.filter(job => job.status === status).length;
}

export function isRetryable(job: QueueJob): boolean {
  return (
    job.status === "failed" &&
    job.attempts < job.maxAttempts
  );
}
