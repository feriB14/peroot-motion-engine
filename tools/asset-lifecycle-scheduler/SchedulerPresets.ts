import type { SchedulerConfig } from "./SchedulerTypes";

export const SCHEDULER_PRESETS: Record<string, SchedulerConfig> = {
  conservative: {
    reviewAfterDays: 90,
    deprecateAfterDays: 180,
    archiveAfterDays: 365,
    deleteReviewAfterDays: 730
  },

  standard: {
    reviewAfterDays: 30,
    deprecateAfterDays: 90,
    archiveAfterDays: 180,
    deleteReviewAfterDays: 365
  },

  archival: {
    reviewAfterDays: 180,
    deprecateAfterDays: 365,
    archiveAfterDays: 730,
    deleteReviewAfterDays: 1460
  }
};
