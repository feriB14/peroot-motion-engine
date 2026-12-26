import { ImageStorageConfig } from "./ImageStorageTypes";

export const DEFAULT_IMAGE_STORAGE_CONFIG: ImageStorageConfig = {
  outputDirectory: "public/images/generated",
  publicDirectory: "/images/generated",
  allowedFormats: ["png", "jpeg", "webp"],
  maxFileSizeBytes: 20 * 1024 * 1024,
  timeoutMs: 60000,
};
