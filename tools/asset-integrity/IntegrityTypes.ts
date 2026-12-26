export interface IntegrityFileInput {
  id: string;
  path: string;
}

export interface IntegrityRecord {
  id: string;
  path: string;
  hash: string;
  sizeBytes: number;
  checkedAt: string;
}

export interface IntegrityManifest {
  version: string;
  createdAt: string;
  algorithm: "sha256";
  totalFiles: number;
  records: IntegrityRecord[];
}

export type IntegrityStatus =
  | "valid"
  | "modified"
  | "missing"
  | "error";

export interface IntegrityCheckResult {
  id: string;
  path: string;
  status: IntegrityStatus;
  expectedHash?: string;
  actualHash?: string;
  message?: string;
}

export interface IntegritySummary {
  totalFiles: number;
  valid: number;
  modified: number;
  missing: number;
  errors: number;
  results: IntegrityCheckResult[];
}
