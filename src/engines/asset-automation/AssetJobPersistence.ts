import {
  mkdir,
  readFile,
  rename,
  writeFile,
} from "node:fs/promises";
import { dirname } from "node:path";
import type { AssetJob } from "./AssetJobTypes";
import type { AssetJobQueue } from "./AssetJobQueue";

type JobSnapshot = {
  version: 1;
  savedAt: number;
  jobs: AssetJob[];
};

export class AssetJobPersistence {
  constructor(private readonly filePath: string) {}

  async save(queue: AssetJobQueue): Promise<void> {
    await mkdir(dirname(this.filePath), { recursive: true });

    const snapshot: JobSnapshot = {
      version: 1,
      savedAt: Date.now(),
      jobs: queue.list(),
    };

    const temporaryPath = `${this.filePath}.tmp`;

    await writeFile(
      temporaryPath,
      JSON.stringify(snapshot, null, 2),
      "utf8"
    );

    await rename(temporaryPath, this.filePath);
  }

  async load(): Promise<AssetJob[]> {
    try {
      const content = await readFile(this.filePath, "utf8");
      const snapshot = JSON.parse(content) as JobSnapshot;

      if (
        snapshot.version !== 1 ||
        !Array.isArray(snapshot.jobs)
      ) {
        throw new Error("Format antrean pekerjaan tidak valid.");
      }

      return snapshot.jobs.filter(
        (job) =>
          job &&
          typeof job.id === "string" &&
          typeof job.type === "string"
      );
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code === "ENOENT") return [];
      throw error;
    }
  }

  async restore(queue: AssetJobQueue): Promise<void> {
    queue.restore(await this.load());
  }
}
