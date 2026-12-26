
export interface ValidationIssue {
  field: string;
  message: string;
}

export interface JobValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

export interface JobValidationConfig {
  allowedTypes: string[];
  maxPayloadBytes: number;
  maxAttempts: number;
}
