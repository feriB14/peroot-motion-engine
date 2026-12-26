export type StoredImageFormat = "png" | "jpeg" | "webp";

export interface ImageDownloadRequest {
  url: string;
  fileName: string;
  outputDirectory: string;
  format?: StoredImageFormat;
  overwrite?: boolean;
  timeoutMs?: number;
}

export interface StoredImage {
  id: string;
  fileName: string;
  filePath: string;
  publicPath: string;
  format: StoredImageFormat;
  sizeBytes: number;
  createdAt: string;
}

export interface ImageStorageConfig {
  outputDirectory: string;
  publicDirectory: string;
  allowedFormats: StoredImageFormat[];
  maxFileSizeBytes: number;
  timeoutMs: number;
}
