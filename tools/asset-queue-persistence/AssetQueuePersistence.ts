import fs from "node:fs/promises";
import path from "node:path";

import type { QueueJob } from "../asset-operation-queue/QueueTypes";

import type {
  QueueSnapshot,
  PersistenceResult
} from "./PersistenceTypes";

import {
  createQueueSnapshot,
  validateQueueSnapshot
} from "./PersistenceUtils";

export class AssetQueuePersistence {
  async save(
    jobs: QueueJob[],
    destination: string
  ): Promise<PersistenceResult> {
    const target = path.resolve(destination);
    const temporary = `${target}.tmp`;

    await fs.mkdir(
      path.dirname(target),
      { recursive: true }
    );

    const snapshot = createQueueSnapshot(jobs);

    await fs.writeFile(
      temporary,
      JSON.stringify(snapshot, null, 2),
      "utf8"
    );

    await fs.rename(temporary, target);

    return {
      success: true,
      path: target,
      totalJobs: jobs.length,
      message: "Snapshot antrean berhasil disimpan."
    };
  }

  async load(
    source: string
  ): Promise<QueueSnapshot> {
    const content = await fs.readFile(source, "utf8");
    const parsed: unknown = JSON.parse(content);

    if (!validateQueueSnapshot(parsed)) {
      throw new Error("Format snapshot antrean tidak valid.");
    }

    return parsed;
  }

  async exists(source: string): Promise<boolean> {
    try {
      await fs.access(source);
      return true;
    } catch {
      return false;
    }
  }
}
