import path from "node:path";
import crypto from "node:crypto";

export function createPackageId(): string {
  return `package_${Date.now()}_${crypto
    .randomBytes(4)
    .toString("hex")}`;
}

export function safePackageName(value: string): string {
  return value
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

export function resolveInsideDirectory(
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
      "Path keluar dari direktori paket."
    );
  }

  return target;
}

export function getPackageExtension(
  filename: string
): string {
  return path.extname(filename).toLowerCase();
}
