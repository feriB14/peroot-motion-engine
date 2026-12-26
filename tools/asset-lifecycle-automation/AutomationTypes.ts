import type { LifecycleSchedule } from "../asset-lifecycle-scheduler/SchedulerTypes";

export interface AutomationLog {
  scheduleId: string;
  assetId: string;
  action: string;
  status: "success" | "skipped" | "error";
  message: string;
  timestamp: string;
}

export interface AutomationResult {
  processed: number;
  successful: number;
  skipped: number;
  errors: number;
  logs: AutomationLog[];
}

export interface AutomationOptions {
  dryRun: boolean;
  maxJobsPerRun: number;
}

export interface AutomationJob {
  schedule: LifecycleSchedule;
  assetId: string;
}
