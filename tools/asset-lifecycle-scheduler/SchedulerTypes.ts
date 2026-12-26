import type { AssetLifecycleStatus } from "../../src/engines/asset-lifecycle/LifecycleTypes";

export type ScheduledAction =
  | "review"
  | "deprecate"
  | "archive"
  | "delete_review";

export interface SchedulerAsset {
  id: string;
  status: AssetLifecycleStatus;
  updatedAt: string;
}

export interface LifecycleSchedule {
  id: string;
  assetId: string;
  action: ScheduledAction;
  executeAt: string;
  reason?: string;
  completed: boolean;
  createdAt: string;
}

export interface SchedulerConfig {
  reviewAfterDays: number;
  deprecateAfterDays: number;
  archiveAfterDays: number;
  deleteReviewAfterDays: number;
}

export interface SchedulerResult {
  total: number;
  pending: number;
  due: number;
  schedules: LifecycleSchedule[];
}
