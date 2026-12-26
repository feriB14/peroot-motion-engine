import type {
  ScheduledJob
} from "./JobSchedulerTypes";

export function isScheduledJobDue(
  job: ScheduledJob,
  now = Date.now()
): boolean {
  return (
    job.enabled &&
    new Date(job.executeAt).getTime() <= now
  );
}

export function validateScheduledJob(
  job: ScheduledJob
): boolean {
  return (
    Boolean(job.id) &&
    Boolean(job.type) &&
    !Number.isNaN(new Date(job.executeAt).getTime()) &&
    (
      job.repeatIntervalMs === undefined ||
      (
        Number.isFinite(job.repeatIntervalMs) &&
        job.repeatIntervalMs > 0
      )
    )
  );
}
