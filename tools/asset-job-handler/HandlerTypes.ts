import type { AssetOperationType, QueueJob } from "../asset-operation-queue/QueueTypes";

export interface JobHandlerContext {
  job: QueueJob;
  signal?: AbortSignal;
}

export interface JobHandlerResult {
  success: boolean;
  message?: string;
  data?: Record<string, unknown>;
}

export type AssetJobHandler = (
  context: JobHandlerContext
) => Promise<JobHandlerResult>;

export interface HandlerDefinition {
  type: AssetOperationType;
  description: string;
  handler: AssetJobHandler;
}
