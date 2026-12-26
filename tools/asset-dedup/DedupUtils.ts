import crypto from "node:crypto";

export function createFileHash(
  content: Buffer
): string {
  return crypto
    .createHash("sha256")
    .update(content)
    .digest("hex");
}

export function calculateReclaimableBytes(
  sizes: number[]
): number {
  if (sizes.length <= 1) return 0;

  const sorted = [...sizes].sort((a, b) => a - b);

  return sorted
    .slice(1)
    .reduce((sum, size) => sum + size, 0);
}

export function clampConcurrency(
  value: number
): number {
  return Math.max(1, Math.min(8, Math.floor(value)));
}
