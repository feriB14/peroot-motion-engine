import type { AssetOperationType } from "../asset-operation-queue/QueueTypes";
import type { AssetJobHandler } from "../asset-job-handler/HandlerTypes";

export interface WorkerRegistration {
  type: AssetOperationType;
  handler: AssetJobHandler;
  enabled: boolean;
  registeredAt: string;
}
