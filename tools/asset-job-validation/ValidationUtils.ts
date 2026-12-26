import type { QueueJob } from "../asset-operation-queue/QueueTypes";
import type { ValidationIssue } from "./ValidationTypes";

export function estimatePayloadSize(
  payload: Record<string, unknown>
): number {
  return new TextEncoder().encode(
    JSON.stringify(payload)
  ).length;
}

export function validateJobFields(
  job: QueueJob
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!job.id.trim()) {
    issues.push({
      field: "id",
      message: "ID pekerjaan wajib diisi."
    });
  }

  if (!job.type) {
    issues.push({
      field: "type",
      message: "Jenis pekerjaan wajib diisi."
    });
  }

  if (
    !Number.isFinite(job.priority) ||
    !Number.isInteger(job.priority)
  ) {
    issues.push({
      field: "priority",
      message: "Prioritas harus berupa bilangan bulat."
    });
  }

  if (
    !Number.isInteger(job.maxAttempts) ||
    job.maxAttempts < 1
  ) {
    issues.push({
      field: "maxAttempts",
      message: "Batas percobaan minimal 1."
    });
  }

  return issues;
}
