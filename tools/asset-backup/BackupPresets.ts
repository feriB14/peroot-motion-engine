import type { BackupConfig } from "./BackupTypes";

export const BACKUP_PRESETS: Record<
  string,
  BackupConfig
> = {
  projectAssets: {
    sourceDirectory: "data/assets",
    backupDirectory: "data/backups/assets",
    compressionLevel: 6,
    overwrite: false
  },

  generatedAssets: {
    sourceDirectory: "public/images/generated",
    backupDirectory: "data/backups/generated",
    compressionLevel: 6,
    overwrite: false
  },

  projectData: {
    sourceDirectory: "data",
    backupDirectory: "data/backups/full",
    compressionLevel: 5,
    overwrite: false
  }
};
