import type { QueueJob } from "../asset-operation-queue/QueueTypes";

export function validateJobPayload(
  job: QueueJob
): boolean {
  return (
    typeof job.id === "string" &&
    typeof job.type === "string" &&
    typeof job.payload === "object" &&
    job.payload !== null
  );
}

export function createHandlerError(
  message: string
): Error {
  return new Error(`Asset job handler: ${message}`);
}
