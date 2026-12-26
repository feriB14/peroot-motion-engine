import fs from "node:fs/promises";
import path from "node:path";

import type {
  AssetPackageManifest
} from "./PackageTypes";

export class PackageReader {
  async readManifest(
    packageDirectory: string
  ): Promise<AssetPackageManifest> {
    const root = path.resolve(packageDirectory);

    const manifestPath = path.resolve(
      root,
      "manifest.json"
    );

    const relative = path.relative(
      root,
      manifestPath
    );

    if (
      relative.startsWith("..") ||
      path.isAbsolute(relative)
    ) {
      throw new Error("Lokasi manifest tidak valid.");
    }

    const content = await fs.readFile(
      manifestPath,
      "utf8"
    );

    return JSON.parse(
      content
    ) as AssetPackageManifest;
  }

  async verifyAssets(
    packageDirectory: string
  ): Promise<string[]> {
    const root = path.resolve(packageDirectory);
    const manifest = await this.readManifest(root);

    const missing: string[] = [];

    for (const asset of manifest.assets) {
      const target = path.resolve(
        root,
        asset.relativePath
      );

      const relative = path.relative(root, target);

      if (
        relative.startsWith("..") ||
        path.isAbsolute(relative)
      ) {
        missing.push(asset.relativePath);
        continue;
      }

      try {
        const stats = await fs.lstat(target);

        if (!stats.isFile() || stats.isSymbolicLink()) {
          missing.push(asset.relativePath);
          continue;
        }

        if (stats.size !== asset.sizeBytes) {
          missing.push(asset.relativePath);
        }
      } catch {
        missing.push(asset.relativePath);
      }
    }

    return missing;
  }
}
