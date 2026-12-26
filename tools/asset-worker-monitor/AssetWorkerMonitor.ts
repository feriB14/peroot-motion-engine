import type {
  WorkerMetric,
  WorkerMonitorSummary
} from "./MonitorTypes";

import {
  calculateAverageDuration
} from "./MonitorUtils";

export class AssetWorkerMonitor {
  private metrics = new Map<string, WorkerMetric>();

  start(
    workerId: string,
    jobId?: string
  ): WorkerMetric {
    const metric: WorkerMetric = {
      workerId,
      jobId,
      startedAt: new Date().toISOString(),
      status: "running"
    };

    this.metrics.set(workerId, metric);

    return metric;
  }

  complete(workerId: string): boolean {
    const metric = this.metrics.get(workerId);

    if (!metric || metric.status !== "running") {
      return false;
    }

    const finishedAt = new Date();

    metric.finishedAt = finishedAt.toISOString();
    metric.durationMs = Math.max(
      0,
      finishedAt.getTime() -
        new Date(metric.startedAt).getTime()
    );

    metric.status = "completed";

    return true;
  }

  fail(
    workerId: string,
    error: string
  ): boolean {
    const metric = this.metrics.get(workerId);

    if (!metric || metric.status !== "running") {
      return false;
    }

    const finishedAt = new Date();

    metric.finishedAt = finishedAt.toISOString();
    metric.durationMs = Math.max(
      0,
      finishedAt.getTime() -
        new Date(metric.startedAt).getTime()
    );

    metric.status = "failed";
    metric.error = error;

    return true;
  }

  get(workerId: string): WorkerMetric | undefined {
    return this.metrics.get(workerId);
  }

  getAll(): WorkerMetric[] {
    return Array.from(this.metrics.values());
  }

  getSummary(): WorkerMonitorSummary {
    const metrics = this.getAll();

    return {
      totalRuns: metrics.length,
      running: metrics.filter(m => m.status === "running").length,
      completed: metrics.filter(m => m.status === "completed").length,
      failed: metrics.filter(m => m.status === "failed").length,
      averageDurationMs: calculateAverageDuration(metrics),
      metrics
    };
  }

  clear(): void {
    this.metrics.clear();
  }
}
