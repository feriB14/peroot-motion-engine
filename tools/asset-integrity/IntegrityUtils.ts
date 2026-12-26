import crypto from "node:crypto";

export function createChecksum(
  content: Buffer
): string {
  return crypto
    .createHash("sha256")
    .update(content)
    .digest("hex");
}

export function compareChecksums(
  expected: string,
  actual: string
): boolean {
  if (expected.length !== actual.length) {
    return false;
  }

  return crypto.timingSafeEqual(
    Buffer.from(expected, "hex"),
    Buffer.from(actual, "hex")
  );
}

export function createIntegrityManifest(
  records: import("./IntegrityTypes").IntegrityRecord[]
): import("./IntegrityTypes").IntegrityManifest {
  return {
    version: "1.0.0",
    createdAt: new Date().toISOString(),
    algorithm: "sha256",
    totalFiles: records.length,
    records
  };
}
