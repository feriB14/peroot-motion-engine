import fs from "node:fs/promises";
import path from "node:path";
import unzipper from "unzipper";

import type {
  RestoreConfig,
  RestoreResult
} from "./BackupTypes";

export class AssetRestoreEngine {
  async restore(
    config: RestoreConfig
  ): Promise<RestoreResult> {
    const archivePath = path.resolve(
      config.archivePath
    );

    const destination = path.resolve(
      config.destinationDirectory
    );

    try {
      const stats = await fs.stat(archivePath);

      if (!stats.isFile()) {
        throw new Error(
          "File backup tidak ditemukan."
        );
      }

      await fs.mkdir(
        destination,
        { recursive: true }
      );

      const directory = await unzipper.Open.file(
        archivePath
      );

      const root = path.resolve(destination);

      for (const entry of directory.files) {
        if (false) {
          throw new Error(
            "Backup berisi symbolic link yang tidak diizinkan."
          );
        }

        const target = path.resolve(
          root,
          entry.path
        );

        const relative = path.relative(root, target);

        if (
          relative === ".." ||
          relative.startsWith(`..${path.sep}`) ||
          path.isAbsolute(relative)
        ) {
          throw new Error(
            "Arsip berisi path yang keluar dari direktori tujuan."
          );
        }

        if (entry.type === "Directory") {
          await fs.mkdir(target, { recursive: true });
          continue;
        }

        if (!config.overwrite) {
          try {
            await fs.access(target);
            throw new Error(
              `File sudah ada: ${entry.path}`
            );
          } catch (error) {
            if (
              error instanceof Error &&
              error.message.startsWith("File sudah ada:")
            ) {
              throw error;
            }
          }
        }

        await fs.mkdir(
          path.dirname(target),
          { recursive: true }
        );

        await new Promise<void>((resolve, reject) => {
          entry.stream()
            .pipe(
              fsSyncCreateWriteStream(target, {
                flags: config.overwrite ? "w" : "wx"
              })
            )
            .on("finish", resolve)
            .on("error", reject);
        });
      }

      return {
        success: true,
        destinationDirectory: destination
      };
    } catch (error) {
      return {
        success: false,
        destinationDirectory: destination,
        error: error instanceof Error
          ? error.message
          : String(error)
      };
    }
  }
}

import { createWriteStream as fsSyncCreateWriteStream } from "node:fs";
