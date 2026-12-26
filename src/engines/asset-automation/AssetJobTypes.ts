export type AssetJobStatus =
  | "pending"
  | "running"
  | "completed"
  | "failed"
  | "cancelled";

export type AssetJobType =
  | "import"
  | "probe"
  | "thumbnail"
  | "metadata"
  | "optimize"
  | "custom";

export type AssetJob = {
  id: string;
  type: AssetJobType;
  assetId?: string;
  payload: Record<string, unknown>;
  status: AssetJobStatus;
  priority: number;
  attempts: number;
  maxAttempts: number;
  createdAt: number;
  updatedAt: number;
  scheduledAt: number;
  startedAt?: number;
  completedAt?: number;
  error?: string;
};

export type AssetJobInput = {
  type: AssetJobType;
  assetId?: string;
  payload?: Record<string, unknown>;
  priority?: number;
  maxAttempts?: number;
  scheduledAt?: number;
};

export type AssetJobProcessor = (
  job: AssetJob
) => Promise<void>;

export type AssetJobResult = {
  jobId: string;
  status: AssetJobStatus;
  error?: string;
  durationMs: number;
};
