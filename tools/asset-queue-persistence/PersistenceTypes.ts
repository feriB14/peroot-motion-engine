import type { QueueJob } from "../asset-operation-queue/QueueTypes";

export interface QueueSnapshot {
  version: string;
  savedAt: string;
  totalJobs: number;
  jobs: QueueJob[];
}

export interface PersistenceResult {
  success: boolean;
  path: string;
  totalJobs: number;
  message: string;
}
