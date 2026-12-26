import type { QueueStatus, AssetOperationType } from "../asset-operation-queue/QueueTypes";

export interface JobHistoryRecord {
  id: string;
  jobId: string;
  type: AssetOperationType;
  status: QueueStatus;
  message?: string;
  startedAt?: string;
  finishedAt: string;
}

export interface JobHistoryDatabase {
  version: string;
  updatedAt: string;
  totalRecords: number;
  records: JobHistoryRecord[];
}

export interface HistoryFilter {
  jobId?: string;
  status?: QueueStatus;
  type?: AssetOperationType;
}
