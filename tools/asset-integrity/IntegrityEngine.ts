import fs from "node:fs/promises";
import crypto from "node:crypto";

import type {
  IntegrityFileInput,
  IntegrityRecord,
  IntegrityManifest,
  IntegrityCheckResult,
  IntegritySummary
} from "./IntegrityTypes";

export class IntegrityEngine {
  async calculate(
    input: IntegrityFileInput
  ): Promise<IntegrityRecord> {
    const stats = await fs.stat(input.path);

    if (!stats.isFile()) {
      throw new Error("Bukan file biasa.");
    }

    const hash = crypto.createHash("sha256");

    await new Promise<void>((resolve, reject) => {
      const stream = require("node:fs")
        .createReadStream(input.path);

      stream.on("data", (chunk: Buffer) => {
        hash.update(chunk);
      });

      stream.on("end", resolve);
      stream.on("error", reject);
    });

    return {
      id: input.id,
      path: input.path,
      hash: hash.digest("hex"),
      sizeBytes: stats.size,
      checkedAt: new Date().toISOString()
    };
  }

  async createManifest(
    inputs: IntegrityFileInput[]
  ): Promise<IntegrityManifest> {
    const records: IntegrityRecord[] = [];

    for (const input of inputs) {
      records.push(await this.calculate(input));
    }

    return {
      version: "1.0.0",
      createdAt: new Date().toISOString(),
      algorithm: "sha256",
      totalFiles: records.length,
      records
    };
  }

  async verify(
    manifest: IntegrityManifest
  ): Promise<IntegritySummary> {
    const results: IntegrityCheckResult[] = [];

    for (const record of manifest.records) {
      try {
        const current = await this.calculate({
          id: record.id,
          path: record.path
        });

        if (current.hash === record.hash) {
          results.push({
            id: record.id,
            path: record.path,
            status: "valid",
            expectedHash: record.hash,
            actualHash: current.hash
          });
        } else {
          results.push({
            id: record.id,
            path: record.path,
            status: "modified",
            expectedHash: record.hash,
            actualHash: current.hash,
            message: "Checksum file berubah."
          });
        }
      } catch (error) {
        const message = error instanceof Error
          ? error.message
          : String(error);

        const missing =
          message.includes("ENOENT");

        results.push({
          id: record.id,
          path: record.path,
          status: missing ? "missing" : "error",
          expectedHash: record.hash,
          message
        });
      }
    }

    return {
      totalFiles: results.length,
      valid: results.filter(
        item => item.status === "valid"
      ).length,
      modified: results.filter(
        item => item.status === "modified"
      ).length,
      missing: results.filter(
        item => item.status === "missing"
      ).length,
      errors: results.filter(
        item => item.status === "error"
      ).length,
      results
    };
  }

  async saveManifest(
    manifest: IntegrityManifest,
    destination: string
  ): Promise<void> {
    const fsModule = await import("node:fs/promises");
    const pathModule = await import("node:path");

    const target = pathModule.resolve(destination);

    await fsModule.mkdir(
      pathModule.dirname(target),
      { recursive: true }
    );

    await fsModule.writeFile(
      target,
      JSON.stringify(manifest, null, 2),
      "utf8"
    );
  }

  async loadManifest(
    source: string
  ): Promise<IntegrityManifest> {
    const content = await fs.readFile(
      source,
      "utf8"
    );

    const parsed = JSON.parse(content);

    if (
      parsed.algorithm !== "sha256" ||
      !Array.isArray(parsed.records)
    ) {
      throw new Error("Manifest checksum tidak valid.");
    }

    return parsed as IntegrityManifest;
  }
}
