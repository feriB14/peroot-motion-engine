import fs from "node:fs/promises";
import path from "node:path";

import type {
  AssetFileEntry,
  AssetScannerConfig,
  AssetScanResult
} from "./AssetScannerTypes";

import {
  normalizeExtension,
  detectMediaType,
  isAllowedExtension,
  isExcludedDirectory,
  normalizeRelativePath,
  isPathInsideRoot
} from "./AssetScannerUtils";

export class AssetFilesystemScanner {
  async scan(
    config: AssetScannerConfig
  ): Promise<AssetScanResult> {
    const rootDirectory = path.resolve(
      config.rootDirectory
    );

    const files: AssetFileEntry[] = [];
    const errors: string[] = [];

    const excluded = config.excludeDirectories ?? [
      "node_modules",
      ".git"
    ];

    const visit = async (
      currentDirectory: string
    ): Promise<void> => {
      let entries;

      try {
        entries = await fs.readdir(
          currentDirectory,
          { withFileTypes: true }
        );
      } catch (error) {
        errors.push(
          `${currentDirectory}: ${
            error instanceof Error
              ? error.message
              : String(error)
          }`
        );
        return;
      }

      for (const entry of entries) {
        const absolutePath = path.join(
          currentDirectory,
          entry.name
        );

        if (entry.isSymbolicLink()) continue;

        if (entry.isDirectory()) {
          if (
            !config.includeHidden &&
            entry.name.startsWith(".")
          ) continue;

          if (
            isExcludedDirectory(
              entry.name,
              excluded
            )
          ) continue;

          if (config.recursive) {
            await visit(absolutePath);
          }

          continue;
        }

        if (!entry.isFile()) continue;

        if (
          !isPathInsideRoot(
            rootDirectory,
            absolutePath
          )
        ) continue;

        const extension = normalizeExtension(
          entry.name
        );

        if (
          !isAllowedExtension(
            extension,
            config.includeExtensions
          )
        ) continue;

        try {
          const stats = await fs.stat(absolutePath);

          if (
            config.maxFileSizeBytes &&
            stats.size > config.maxFileSizeBytes
          ) continue;

          const file: AssetFileEntry = {
            absolutePath,
            relativePath: normalizeRelativePath(
              path.relative(
                rootDirectory,
                absolutePath
              )
            ),
            filename: entry.name,
            extension,
            mediaType: detectMediaType(extension),
            sizeBytes: stats.size,
            modifiedAt: stats.mtime.toISOString()
          };

          files.push(file);
        } catch (error) {
          errors.push(
            `${absolutePath}: ${
              error instanceof Error
                ? error.message
                : String(error)
            }`
          );
        }
      }
    };

    await visit(rootDirectory);

    const totalBytes = files.reduce(
      (sum, file) => sum + file.sizeBytes,
      0
    );

    return {
      rootDirectory,
      scannedAt: new Date().toISOString(),
      totalFiles: files.length,
      totalBytes,
      files,
      errors
    };
  }
}
