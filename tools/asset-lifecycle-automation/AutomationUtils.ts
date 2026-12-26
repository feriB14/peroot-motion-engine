import type { LifecycleSchedule } from "../asset-lifecycle-scheduler/SchedulerTypes";

import type { AutomationLog } from "./AutomationTypes";

export function createAutomationLog(
  schedule: LifecycleSchedule,
  status: AutomationLog["status"],
  message: string
): AutomationLog {
  return {
    scheduleId: schedule.id,
    assetId: schedule.assetId,
    action: schedule.action,
    status,
    message,
    timestamp: new Date().toISOString()
  };
}

export function isScheduleDue(
  schedule: LifecycleSchedule,
  now = Date.now()
): boolean {
  return (
    !schedule.completed &&
    new Date(schedule.executeAt).getTime() <= now
  );
}
