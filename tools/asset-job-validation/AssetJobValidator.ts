import type { QueueJob } from "../asset-operation-queue/QueueTypes";

import type {
  JobValidationConfig,
  JobValidationResult
} from "./ValidationTypes";

import {
  estimatePayloadSize,
  validateJobFields
} from "./ValidationUtils";

export class AssetJobValidator {
  constructor(
    private config: JobValidationConfig
  ) {}

  validate(job: QueueJob): JobValidationResult {
    const issues = validateJobFields(job);

    if (!this.config.allowedTypes.includes(job.type)) {
      issues.push({
        field: "type",
        message: `Jenis pekerjaan tidak diizinkan: ${job.type}`
      });
    }

    if (
      job.maxAttempts >
      this.config.maxAttempts
    ) {
      issues.push({
        field: "maxAttempts",
        message: "Jumlah percobaan melampaui batas konfigurasi."
      });
    }

    try {
      const payloadSize = estimatePayloadSize(job.payload);

      if (payloadSize > this.config.maxPayloadBytes) {
        issues.push({
          field: "payload",
          message: "Ukuran payload terlalu besar."
        });
      }
    } catch {
      issues.push({
        field: "payload",
        message: "Payload tidak dapat diserialisasi."
      });
    }

    return {
      valid: issues.length === 0,
      issues
    };
  }
}
