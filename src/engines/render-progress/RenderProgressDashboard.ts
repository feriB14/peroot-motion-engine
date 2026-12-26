import type { RenderProgressEntry } from "./RenderProgressTypes";

export type RenderProgressDashboardSummary = {
  total: number;
  queued: number;
  rendering: number;
  completed: number;
  failed: number;
  cancelled: number;
  averageProgress: number;
  overallProgress: number;
};

export type RenderProgressDashboardData = {
  summary: RenderProgressDashboardSummary;
  active: RenderProgressEntry[];
  recent: RenderProgressEntry[];
  failed: RenderProgressEntry[];
  completed: RenderProgressEntry[];
};

export class RenderProgressDashboard {
  build(
    entries: RenderProgressEntry[]
  ): RenderProgressDashboardData {
    const count = (status: RenderProgressEntry["status"]) =>
      entries.filter((entry) => entry.status === status).length;

    const total = entries.length;

    const averageProgress = total
      ? entries.reduce((sum, entry) => sum + entry.progress, 0) / total
      : 0;

    const overallProgress = total
      ? entries.reduce((sum, entry) => {
          if (entry.status === "completed") return sum + 100;
          return sum + entry.progress;
        }, 0) / total
      : 0;

    const recent = [...entries]
      .sort((a, b) => b.updatedAt - a.updatedAt);

    return {
      summary: {
        total,
        queued: count("queued"),
        rendering: count("rendering"),
        completed: count("completed"),
        failed: count("failed"),
        cancelled: count("cancelled"),
        averageProgress: Math.round(averageProgress * 100) / 100,
        overallProgress: Math.round(overallProgress * 100) / 100,
      },
      active: entries.filter(
        (entry) => entry.status === "rendering"
      ),
      recent: recent.slice(0, 20),
      failed: recent.filter(
        (entry) => entry.status === "failed"
      ),
      completed: recent.filter(
        (entry) => entry.status === "completed"
      ),
    };
  }
}

export const renderProgressDashboard =
  new RenderProgressDashboard();
