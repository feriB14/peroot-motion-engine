import fs from "node:fs/promises";
import path from "node:path";

import type {
  QuarantineConfig,
  QuarantineRecord,
  QuarantineReason,
  QuarantineResult,
  QuarantineManifest
} from "./QuarantineTypes";

import {
  createQuarantineId,
  getSafeQuarantinePath,
  isInsideDirectory
} from "./QuarantineUtils";

export class AssetQuarantineEngine {
  private records = new Map<string, QuarantineRecord>();

  constructor(
    private config: QuarantineConfig
  ) {}

  async quarantine(
    originalPath: string,
    reason: QuarantineReason,
    checksum?: string
  ): Promise<QuarantineResult> {
    const source = path.resolve(originalPath);
    const quarantineRoot = path.resolve(
      this.config.quarantineDirectory
    );

    if (isInsideDirectory(source, quarantineRoot)) {
      return {
        success: false,
        message: "File sudah berada di dalam karantina."
      };
    }

    try {
      const stats = await fs.lstat(source);

      if (!stats.isFile() || stats.isSymbolicLink()) {
        return {
          success: false,
          message: "Hanya file biasa yang dapat dikarantina."
        };
      }

      const destination = getSafeQuarantinePath(
        quarantineRoot,
        source,
        this.config.preserveDirectoryStructure
      );

      await fs.mkdir(
        path.dirname(destination),
        { recursive: true }
      );

      let finalDestination = destination;

      if (this.config.preventOverwrite) {
        try {
          await fs.access(finalDestination);
          finalDestination = `${destination}.${Date.now()}`;
        } catch {
          // Lokasi belum digunakan.
        }
      }

      await fs.rename(source, finalDestination);

      const record: QuarantineRecord = {
        id: createQuarantineId(),
        originalPath: source,
        quarantinePath: finalDestination,
        reason,
        checksum,
        quarantinedAt: new Date().toISOString()
      };

      this.records.set(record.id, record);

      return {
        success: true,
        record,
        message: "File berhasil dipindahkan ke karantina."
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error
          ? error.message
          : String(error)
      };
    }
  }

  async restore(
    id: string
  ): Promise<QuarantineResult> {
    const record = this.records.get(id);

    if (!record) {
      return {
        success: false,
        message: "Catatan karantina tidak ditemukan."
      };
    }

    try {
      await fs.access(record.quarantinePath);

      await fs.mkdir(
        path.dirname(record.originalPath),
        { recursive: true }
      );

      try {
        await fs.access(record.originalPath);

        return {
          success: false,
          record,
          message: "Lokasi asli sudah berisi file. Pemulihan dibatalkan."
        };
      } catch {
        // Lokasi asli masih kosong.
      }

      await fs.rename(
        record.quarantinePath,
        record.originalPath
      );

      record.restoredAt = new Date().toISOString();

      return {
        success: true,
        record,
        message: "File berhasil dipulihkan."
      };
    } catch (error) {
      return {
        success: false,
        record,
        message: error instanceof Error
          ? error.message
          : String(error)
      };
    }
  }

  getRecord(id: string): QuarantineRecord | undefined {
    return this.records.get(id);
  }

  getAllRecords(): QuarantineRecord[] {
    return Array.from(this.records.values());
  }

  createManifest(): QuarantineManifest {
    return {
      version: "1.0.0",
      updatedAt: new Date().toISOString(),
      records: this.getAllRecords()
    };
  }

  loadManifest(manifest: QuarantineManifest): void {
    this.records.clear();

    for (const record of manifest.records) {
      this.records.set(record.id, record);
    }
  }

  async saveManifest(destination: string): Promise<void> {
    const target = path.resolve(destination);

    await fs.mkdir(
      path.dirname(target),
      { recursive: true }
    );

    await fs.writeFile(
      target,
      JSON.stringify(this.createManifest(), null, 2),
      "utf8"
    );
  }

  async loadManifestFromFile(source: string): Promise<void> {
    const content = await fs.readFile(source, "utf8");
    const parsed = JSON.parse(content) as QuarantineManifest;

    if (
      parsed.version !== "1.0.0" ||
      !Array.isArray(parsed.records)
    ) {
      throw new Error("Manifest karantina tidak valid.");
    }

    this.loadManifest(parsed);
  }
}
