import fs from "node:fs/promises";
import path from "node:path";
const archiver: any = require("archiver");
import { createWriteStream } from "node:fs";

import type {
  BackupConfig,
  BackupManifest,
  BackupResult
} from "./BackupTypes";

import {
  createBackupId,
  normalizeCompressionLevel
} from "./BackupUtils";

export class AssetBackupEngine {
  constructor(
    private config: BackupConfig
  ) {}

  async createBackup(): Promise<BackupResult> {
    const source = path.resolve(
      this.config.sourceDirectory
    );

    const backupRoot = path.resolve(
      this.config.backupDirectory
    );

    const id = createBackupId();
    const archivePath = path.join(
      backupRoot,
      `${id}.zip`
    );

    try {
      const sourceStats = await fs.stat(source);

      if (!sourceStats.isDirectory()) {
        throw new Error(
          "Source backup bukan direktori."
        );
      }

      await fs.mkdir(
        backupRoot,
        { recursive: true }
      );

      await new Promise<void>((resolve, reject) => {
        const output = createWriteStream(archivePath);

        const archive = archiver("zip", {
          zlib: {
            level: normalizeCompressionLevel(
              this.config.compressionLevel
            )
          }
        });

        output.on("close", resolve);
        output.on("error", reject);
        archive.on("error", reject);

        archive.pipe(output);

        archive.directory(source, false);

        archive.finalize().catch(reject);
      });

      const stats = await fs.stat(archivePath);

      const manifest: BackupManifest = {
        id,
        sourceDirectory: source,
        archivePath,
        createdAt: new Date().toISOString(),
        sizeBytes: stats.size,
        format: "zip"
      };

      await fs.writeFile(
        path.join(backupRoot, `${id}.json`),
        JSON.stringify(manifest, null, 2),
        "utf8"
      );

      return {
        success: true,
        manifest
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error
          ? error.message
          : String(error)
      };
    }
  }

  async listBackups(): Promise<BackupManifest[]> {
    const root = path.resolve(
      this.config.backupDirectory
    );

    try {
      const entries = await fs.readdir(root);
      const manifests: BackupManifest[] = [];

      for (const entry of entries) {
        if (!entry.endsWith(".json")) continue;

        try {
          const content = await fs.readFile(
            path.join(root, entry),
            "utf8"
          );

          manifests.push(JSON.parse(content));
        } catch {
          continue;
        }
      }

      return manifests.sort(
        (a, b) =>
          b.createdAt.localeCompare(a.createdAt)
      );
    } catch {
      return [];
    }
  }
}
