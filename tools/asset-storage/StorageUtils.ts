import path from "node:path";

export function createSafeDirectoryName(
  value: string
): string {
  return value
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

export function resolveStoragePath(
  root: string,
  ...segments: string[]
): string {
  const base = path.resolve(root);
  const target = path.resolve(base, ...segments);
  const relative = path.relative(base, target);

  if (
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  ) {
    throw new Error(
      "Lokasi penyimpanan berada di luar root."
    );
  }

  return target;
}

export function getStorageCategories() {
  return [
    "images",
    "audio",
    "video",
    "thumbnails",
    "fonts",
    "exports",
    "temp"
  ] as const;
}
