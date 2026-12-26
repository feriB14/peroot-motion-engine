import type {
  WorkerMetric
} from "./MonitorTypes";

export function calculateAverageDuration(
  metrics: WorkerMetric[]
): number {
  const completed = metrics.filter(
    metric => metric.durationMs !== undefined
  );

  if (completed.length === 0) {
    return 0;
  }

  const total = completed.reduce(
    (sum, metric) => sum + (metric.durationMs ?? 0),
    0
  );

  return total / completed.length;
}
