import path from "node:path";
import type { AssetMediaType } from "./AssetScannerTypes";

const IMAGE_EXTENSIONS = [
  ".png", ".jpg", ".jpeg", ".webp",
  ".gif", ".svg", ".bmp", ".avif"
];

const AUDIO_EXTENSIONS = [
  ".mp3", ".wav", ".aac", ".ogg",
  ".m4a", ".flac", ".opus"
];

const VIDEO_EXTENSIONS = [
  ".mp4", ".mov", ".mkv", ".webm",
  ".avi", ".m4v", ".mpeg"
];

export function normalizeExtension(
  filename: string
): string {
  return path.extname(filename).toLowerCase();
}

export function detectMediaType(
  extension: string
): AssetMediaType {
  const ext = extension.toLowerCase();

  if (IMAGE_EXTENSIONS.includes(ext)) return "image";
  if (AUDIO_EXTENSIONS.includes(ext)) return "audio";
  if (VIDEO_EXTENSIONS.includes(ext)) return "video";

  return "unknown";
}

export function isAllowedExtension(
  extension: string,
  includeExtensions?: string[]
): boolean {
  if (!includeExtensions?.length) return true;

  const normalized = includeExtensions.map(
    item => item.toLowerCase().startsWith(".")
      ? item.toLowerCase()
      : `.${item.toLowerCase()}`
  );

  return normalized.includes(extension.toLowerCase());
}

export function isExcludedDirectory(
  directoryName: string,
  excluded: string[] = []
): boolean {
  return excluded.includes(directoryName);
}

export function normalizeRelativePath(
  value: string
): string {
  return value.split(path.sep).join("/");
}

export function isPathInsideRoot(
  root: string,
  target: string
): boolean {
  const relative = path.relative(root, target);

  return (
    relative !== "" &&
    !relative.startsWith("..") &&
    !path.isAbsolute(relative)
  );
}
