export type AssetMediaType =
  | "image"
  | "audio"
  | "video"
  | "unknown";

export interface AssetScannerConfig {
  rootDirectory: string;
  recursive: boolean;
  includeExtensions?: string[];
  excludeDirectories?: string[];
  maxFileSizeBytes?: number;
  includeHidden?: boolean;
}

export interface AssetFileEntry {
  absolutePath: string;
  relativePath: string;
  filename: string;
  extension: string;
  mediaType: AssetMediaType;
  sizeBytes: number;
  modifiedAt: string;
}

export interface AssetScanResult {
  rootDirectory: string;
  scannedAt: string;
  totalFiles: number;
  totalBytes: number;
  files: AssetFileEntry[];
  errors: string[];
}

export interface AssetScannerSummary {
  totalFiles: number;
  totalBytes: number;
  images: number;
  audio: number;
  videos: number;
  unknown: number;
}
