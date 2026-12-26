import fs from "node:fs/promises";
import path from "node:path";

import type {
  PackageConfig,
  PackageResult,
  PackagedAsset,
  AssetPackageManifest
} from "./PackageTypes";

import {
  createPackageId,
  safePackageName,
  resolveInsideDirectory
} from "./PackageUtils";

export class AssetPackageEngine {
  async createPackage(
    config: PackageConfig
  ): Promise<PackageResult> {
    const missingFiles: string[] = [];
    const errors: string[] = [];

    const safeProjectId = safePackageName(
      config.projectId
    );

    if (!safeProjectId) {
      throw new Error("Project ID tidak valid.");
    }

    const packageId = createPackageId();

    const packageDirectory = resolveInsideDirectory(
      config.outputDirectory,
      safeProjectId,
      packageId
    );

    const packagedAssets: PackagedAsset[] = [];

    try {
      await fs.mkdir(
        packageDirectory,
        { recursive: true }
      );

      for (const asset of config.assets) {
        try {
          const sourcePath = path.resolve(
            asset.sourcePath
          );

          const stats = await fs.lstat(sourcePath);

          if (!stats.isFile() || stats.isSymbolicLink()) {
            missingFiles.push(asset.sourcePath);
            continue;
          }

          const category = safePackageName(
            asset.category
          ) || "other";

          const filename = path.basename(sourcePath);

          const destinationDirectory =
            resolveInsideDirectory(
              packageDirectory,
              "assets",
              category
            );

          const destinationPath =
            resolveInsideDirectory(
              destinationDirectory,
              filename
            );

          await fs.mkdir(
            destinationDirectory,
            { recursive: true }
          );

          if (!config.overwrite) {
            try {
              await fs.access(destinationPath);
              throw new Error(
                `File tujuan sudah ada: ${filename}`
              );
            } catch (error) {
              if (
                error instanceof Error &&
                error.message.startsWith(
                  "File tujuan sudah ada:"
                )
              ) {
                throw error;
              }
            }
          }

          await fs.copyFile(
            sourcePath,
            destinationPath
          );

          const relativePath = path.relative(
            packageDirectory,
            destinationPath
          ).split(path.sep).join("/");

          packagedAssets.push({
            id: asset.id,
            category,
            filename,
            relativePath,
            sizeBytes: stats.size,
            sourcePath
          });
        } catch (error) {
          errors.push(
            `${asset.sourcePath}: ${
              error instanceof Error
                ? error.message
                : String(error)
            }`
          );
        }
      }

      const totalBytes = packagedAssets.reduce(
        (sum, asset) => sum + asset.sizeBytes,
        0
      );

      const manifest: AssetPackageManifest = {
        packageId,
        projectId: config.projectId,
        projectName: config.projectName,
        createdAt: new Date().toISOString(),
        totalAssets: packagedAssets.length,
        totalBytes,
        assets: packagedAssets
      };

      const manifestPath = path.join(
        packageDirectory,
        "manifest.json"
      );

      await fs.writeFile(
        manifestPath,
        JSON.stringify(manifest, null, 2),
        "utf8"
      );

      return {
        success: errors.length === 0 &&
          missingFiles.length === 0,
        packageDirectory,
        manifestPath,
        manifest,
        missingFiles,
        errors
      };
    } catch (error) {
      return {
        success: false,
        packageDirectory,
        missingFiles,
        errors: [
          ...errors,
          error instanceof Error
            ? error.message
            : String(error)
        ]
      };
    }
  }
}
