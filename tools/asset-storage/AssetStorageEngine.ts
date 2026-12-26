import fs from "node:fs/promises";
import path from "node:path";

import type {
  StorageConfig,
  StorageCategory,
  StorageLocation,
  StorageProject,
  StorageSummary
} from "./StorageTypes";

import {
  createSafeDirectoryName,
  resolveStoragePath,
  getStorageCategories
} from "./StorageUtils";

export class AssetStorageEngine {
  constructor(
    private config: StorageConfig
  ) {}

  private getRoot(): string {
    return path.resolve(
      this.config.rootDirectory
    );
  }

  async initialize(): Promise<StorageSummary> {
    const root = this.getRoot();

    if (this.config.createDirectories) {
      await fs.mkdir(root, { recursive: true });
    }

    const locations = await Promise.all(
      getStorageCategories().map(
        category => this.getLocation(category)
      )
    );

    if (this.config.createDirectories) {
      for (const location of locations) {
        await fs.mkdir(
          location.absolutePath,
          { recursive: true }
        );
      }
    }

    const updated = await Promise.all(
      getStorageCategories().map(
        category => this.getLocation(category)
      )
    );

    return {
      rootPath: root,
      totalDirectories: updated.length,
      existingDirectories: updated.filter(
        item => item.exists
      ).length,
      missingDirectories: updated.filter(
        item => !item.exists
      ).length
    };
  }

  async getLocation(
    category: StorageCategory
  ): Promise<StorageLocation> {
    const absolutePath = resolveStoragePath(
      this.getRoot(),
      category
    );

    let exists = false;

    try {
      const stats = await fs.stat(absolutePath);
      exists = stats.isDirectory();
    } catch {
      exists = false;
    }

    return {
      category,
      absolutePath,
      relativePath: path.relative(
        this.getRoot(),
        absolutePath
      ),
      exists
    };
  }

  async createProject(
    projectId: string,
    projectName: string
  ): Promise<StorageProject> {
    const safeId = createSafeDirectoryName(
      projectId
    );

    if (!safeId) {
      throw new Error("Project ID tidak valid.");
    }

    const projectRoot = resolveStoragePath(
      this.getRoot(),
      this.config.projectDirectory,
      safeId
    );

    await fs.mkdir(
      projectRoot,
      { recursive: true }
    );

    const directories = await Promise.all(
      getStorageCategories().map(
        async category => {
          const absolutePath = resolveStoragePath(
            projectRoot,
            category
          );

          await fs.mkdir(
            absolutePath,
            { recursive: true }
          );

          return {
            category,
            absolutePath,
            relativePath: path.relative(
              projectRoot,
              absolutePath
            ),
            exists: true
          };
        }
      )
    );

    return {
      projectId,
      projectName,
      rootPath: projectRoot,
      directories
    };
  }

  async getProjectDirectory(
    projectId: string,
    category: StorageCategory
  ): Promise<string> {
    const safeId = createSafeDirectoryName(
      projectId
    );

    if (!safeId) {
      throw new Error("Project ID tidak valid.");
    }

    return resolveStoragePath(
      this.getRoot(),
      this.config.projectDirectory,
      safeId,
      category
    );
  }
}
