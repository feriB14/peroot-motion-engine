export interface BackupConfig {
  sourceDirectory: string;
  backupDirectory: string;
  compressionLevel: number;
  overwrite: boolean;
}

export interface BackupManifest {
  id: string;
  sourceDirectory: string;
  archivePath: string;
  createdAt: string;
  sizeBytes: number;
  format: "zip";
}

export interface BackupResult {
  success: boolean;
  manifest?: BackupManifest;
  error?: string;
}

export interface RestoreConfig {
  archivePath: string;
  destinationDirectory: string;
  overwrite: boolean;
}

export interface RestoreResult {
  success: boolean;
  destinationDirectory: string;
  error?: string;
}
