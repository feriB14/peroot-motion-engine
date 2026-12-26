import type { AssetJobQueue } from "./AssetJobQueue";

export type AssetRecoveryReport = {
  recovered: number;
  pending: number;
  failed: number;
};

export function recoverInterruptedJobs(
  queue: AssetJobQueue
): AssetRecoveryReport {
  let recovered = 0;

  for (const job of queue.list()) {
    if (job.status !== "running") continue;

    queue.update(job.id, {
      status: job.attempts < job.maxAttempts
        ? "pending"
        : "failed",
      scheduledAt: Date.now(),
      error: "Pekerjaan dipulihkan setelah proses sebelumnya terhenti.",
    });

    recovered++;
  }

  const stats = queue.getStatistics();

  return {
    recovered,
    pending: stats.pending,
    failed: stats.failed,
  };
}
