export type AssetOperationType =
  | "checksum"
  | "thumbnail"
  | "conversion"
  | "quarantine"
  | "package"
  | "backup"
  | "custom";

export type QueueStatus =
  | "pending"
  | "processing"
  | "completed"
  | "failed"
  | "cancelled";

export interface QueueJob {
  id: string;
  type: AssetOperationType;
  assetId?: string;
  payload: Record<string, unknown>;
  priority: number;
  status: QueueStatus;
  attempts: number;
  maxAttempts: number;
  createdAt: string;
  updatedAt: string;
  error?: string;
}

export interface QueueConfig {
  maxConcurrent: number;
  defaultMaxAttempts: number;
  retryDelayMs: number;
}

export interface QueueSummary {
  total: number;
  pending: number;
  processing: number;
  completed: number;
  failed: number;
  cancelled: number;
}
