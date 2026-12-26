import type {
  LifecycleSchedule,
  SchedulerAsset,
  SchedulerConfig,
  ScheduledAction
} from "./SchedulerTypes";

const DAY_MS = 24 * 60 * 60 * 1000;

export function addDays(
  date: Date,
  days: number
): Date {
  return new Date(date.getTime() + days * DAY_MS);
}

export function createSchedule(
  asset: SchedulerAsset,
  action: ScheduledAction,
  days: number,
  reason?: string
): LifecycleSchedule {
  const baseDate = new Date(asset.updatedAt);

  if (Number.isNaN(baseDate.getTime())) {
    throw new Error(`Tanggal aset tidak valid: ${asset.id}`);
  }

  return {
    id: `schedule_${asset.id}_${action}`,
    assetId: asset.id,
    action,
    executeAt: addDays(baseDate, days).toISOString(),
    reason,
    completed: false,
    createdAt: new Date().toISOString()
  };
}

export function getDueSchedules(
  schedules: LifecycleSchedule[],
  now = Date.now()
): LifecycleSchedule[] {
  return schedules.filter(schedule =>
    !schedule.completed &&
    new Date(schedule.executeAt).getTime() <= now
  );
}

export function getApplicableAction(
  asset: SchedulerAsset,
  config: SchedulerConfig
): { action: ScheduledAction; days: number } | null {
  switch (asset.status) {
    case "active":
      return {
        action: "review",
        days: config.reviewAfterDays
      };

    case "deprecated":
      return {
        action: "archive",
        days: config.archiveAfterDays
      };

    case "archived":
      return {
        action: "delete_review",
        days: config.deleteReviewAfterDays
      };

    default:
      return null;
  }
}
