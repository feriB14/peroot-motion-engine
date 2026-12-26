import {
  mkdir,
  readFile,
  writeFile,
  rename,
} from "node:fs/promises";

import path from "node:path";
import { randomUUID } from "node:crypto";

import {
  AssetPersistenceConfig,
  PersistenceResult,
} from "./PersistenceTypes";

import {
  resolveStoragePath,
  serializeJSON,
  parseJSON,
} from "./PersistenceUtils";

export class AssetPersistenceEngine {
  constructor(
    private config: AssetPersistenceConfig,
  ) {}

  async save<T>(
    fileName: string,
    data: T,
  ): Promise<PersistenceResult> {
    const filePath = resolveStoragePath(
      this.config.rootDirectory,
      fileName,
    );

    const directory = path.dirname(filePath);

    const temporaryPath = path.join(
      directory,
      `.${path.basename(filePath)}.${randomUUID()}.tmp`,
    );

    try {
      await mkdir(directory, { recursive: true });

      const content = serializeJSON(
        data,
        this.config.prettyPrint,
      );

      await writeFile(temporaryPath, content, {
        encoding: "utf8",
        flag: "wx",
      });

      await rename(temporaryPath, filePath);

      return {
        success: true,
        filePath,
      };
    } catch (error) {
      return {
        success: false,
        filePath,
        error:
          error instanceof Error
            ? error.message
            : "Unknown persistence error",
      };
    }
  }

  async load<T>(
    fileName: string,
  ): Promise<T | null> {
    const filePath = resolveStoragePath(
      this.config.rootDirectory,
      fileName,
    );

    try {
      const content = await readFile(
        filePath,
        "utf8",
      );

      return parseJSON<T>(content);
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        error.code === "ENOENT"
      ) {
        return null;
      }

      throw error;
    }
  }

  async exists(fileName: string): Promise<boolean> {
    const filePath = resolveStoragePath(
      this.config.rootDirectory,
      fileName,
    );

    try {
      await readFile(filePath);
      return true;
    } catch {
      return false;
    }
  }
}
