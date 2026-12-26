import type { QueueJob } from "../asset-operation-queue/QueueTypes";

import type { QueueSnapshot } from "./PersistenceTypes";

export function createQueueSnapshot(
  jobs: QueueJob[]
): QueueSnapshot {
  return {
    version: "1.0.0",
    savedAt: new Date().toISOString(),
    totalJobs: jobs.length,
    jobs
  };
}

export function validateQueueSnapshot(
  value: unknown
): value is QueueSnapshot {
  if (!value || typeof value !== "object") {
    return false;
  }

  const snapshot = value as QueueSnapshot;

  return (
    snapshot.version === "1.0.0" &&
    Array.isArray(snapshot.jobs) &&
    snapshot.jobs.every(job =>
      typeof job.id === "string" &&
      typeof job.type === "string" &&
      typeof job.status === "string"
    )
  );
}
