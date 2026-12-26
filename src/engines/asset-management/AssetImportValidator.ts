import type {
  AssetFileInput,
  AssetImportOptions,
  ManagedAssetType,
} from "./AssetManagementTypes";

const extensions: Record<ManagedAssetType, string[]> = {
  image: ["png", "jpg", "jpeg", "webp", "gif", "bmp", "svg"],
  video: ["mp4", "mov", "webm", "mkv", "avi"],
  audio: ["mp3", "wav", "aac", "m4a", "ogg", "flac"],
  font: ["ttf", "otf", "woff", "woff2"],
  other: [],
};

export function getAssetExtension(name: string): string {
  const index = name.lastIndexOf(".");
  return index >= 0 ? name.slice(index + 1).toLowerCase() : "";
}

export function detectAssetType(
  file: AssetFileInput
): ManagedAssetType {
  const extension = getAssetExtension(file.name);

  for (const [type, list] of Object.entries(extensions)) {
    if (list.includes(extension)) return type as ManagedAssetType;
  }

  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  if (file.type.startsWith("audio/")) return "audio";
  if (file.type.startsWith("font/")) return "font";

  return "other";
}

export function validateAssetImport(
  file: AssetFileInput,
  options: AssetImportOptions = {}
): string[] {
  const errors: string[] = [];
  const type = detectAssetType(file);
  const extension = getAssetExtension(file.name);

  if (!file.name.trim()) errors.push("Nama file kosong.");

  if (!Number.isFinite(file.size) || file.size <= 0) {
    errors.push("Ukuran file tidak valid atau kosong.");
  }

  if (
    options.maxSizeBytes !== undefined &&
    file.size > options.maxSizeBytes
  ) {
    errors.push("Ukuran file melebihi batas maksimum.");
  }

  if (
    options.allowedTypes &&
    !options.allowedTypes.includes(type)
  ) {
    errors.push(`Jenis aset ${type} tidak diizinkan.`);
  }

  if (!extension) {
    errors.push("File tidak memiliki ekstensi.");
  }

  return errors;
}
