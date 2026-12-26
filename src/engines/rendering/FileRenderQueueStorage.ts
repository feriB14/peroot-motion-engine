import {
  mkdir,
  readFile,
  rename,
  writeFile,
  unlink,
} from "node:fs/promises";
import { dirname } from "node:path";
import type { RenderQueueStorage } from "./RenderQueuePersistence";

export class FileRenderQueueStorage implements RenderQueueStorage {
  constructor(private readonly filePath: string) {
    if (!filePath.trim()) {
      throw new Error("Queue storage file path is required");
    }
  }

  async read(): Promise<string | null> {
    try {
      return await readFile(this.filePath, "utf8");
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

  async write(data: string): Promise<void> {
    const directory = dirname(this.filePath);
    const temporaryPath = `${this.filePath}.tmp`;

    await mkdir(directory, { recursive: true });

    try {
      await writeFile(temporaryPath, data, "utf8");
      await rename(temporaryPath, this.filePath);
    } catch (error) {
      try {
        await unlink(temporaryPath);
      } catch {
        // File sementara mungkin belum terbentuk.
      }
      throw error;
    }
  }

  async remove(): Promise<void> {
    try {
      await unlink(this.filePath);
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "code" in error &&
        error.code === "ENOENT"
      ) {
        return;
      }
      throw error;
    }
  }
}
