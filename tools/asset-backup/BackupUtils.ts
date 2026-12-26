import path from "node:path";
import crypto from "node:crypto";

export function createBackupId(): string {
  return `backup_${Date.now()}_${crypto
    .randomBytes(4)
    .toString("hex")}`;
}

export function resolveSafePath(
  root: string,
  target: string
): string {
  const base = path.resolve(root);
  const resolved = path.resolve(target);
  const relative = path.relative(base, resolved);

  if (
    relative === ".." ||
    relative.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relative)
  ) {
    throw new Error(
      "Path berada di luar direktori yang diizinkan."
    );
  }

  return resolved;
}

export function normalizeCompressionLevel(
  level: number
): number {
  return Math.max(0, Math.min(9, Math.floor(level)));
}
