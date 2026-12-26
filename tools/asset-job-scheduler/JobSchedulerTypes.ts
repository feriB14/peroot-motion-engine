import type { AssetOperationType } from "../asset-operation-queue/QueueTypes";

export interface ScheduledJobInput {
  id: string;
  type: AssetOperationType;
  assetId?: string;
  payload?: Record<string, unknown>;
  priority?: number;
  executeAt: string;
  repeatIntervalMs?: number;
}

export interface ScheduledJob extends ScheduledJobInput {
  enabled: boolean;
  lastExecutedAt?: string;
  executions: number;
  createdAt: string;
}

export interface SchedulerRunResult {
  due: number;
  queued: number;
  failed: number;
  jobIds: string[];
}
