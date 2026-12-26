export type QuarantineReason =
  | "modified"
  | "corrupted"
  | "suspicious"
  | "manual";

export interface QuarantineRecord {
  id: string;
  originalPath: string;
  quarantinePath: string;
  reason: QuarantineReason;
  checksum?: string;
  quarantinedAt: string;
  restoredAt?: string;
}

export interface QuarantineConfig {
  quarantineDirectory: string;
  preserveDirectoryStructure: boolean;
  preventOverwrite: boolean;
}

export interface QuarantineResult {
  success: boolean;
  record?: QuarantineRecord;
  message: string;
}

export interface QuarantineManifest {
  version: string;
  updatedAt: string;
  records: QuarantineRecord[];
}
