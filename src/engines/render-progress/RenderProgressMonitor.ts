import {
  mkdir,
  readFile,
  writeFile,
} from "node:fs/promises";

import {
  RenderProgressEntry,
  RenderProgressListener,
  RenderProgressUpdate,
} from "./RenderProgressTypes";

import { projectEventBus } from "../events";

const STORE_DIRECTORY = ".peroot-data";
const STORE_FILE = ".peroot-data/render-progress.json";

export class RenderProgressMonitor {
  private entries = new Map<string, RenderProgressEntry>();
  private listeners = new Set<RenderProgressListener>();
  private saveQueue: Promise<void> = Promise.resolve();
  private loaded = false;

  async load(): Promise<number> {
    if (this.loaded) return this.entries.size;
    this.loaded = true;

    try {
      await mkdir(STORE_DIRECTORY, { recursive: true });

      const content = await readFile(STORE_FILE, "utf8");
      const saved = JSON.parse(content) as RenderProgressEntry[];

      if (!Array.isArray(saved)) return 0;

      const now = Date.now();

      for (const entry of saved) {
        if (
          entry &&
          typeof entry.jobId === "string" &&
          typeof entry.progress === "number"
        ) {
          const recovered: RenderProgressEntry =
            entry.status === "rendering"
              ? {
                  ...entry,
                  status: "failed",
                  message: "Render terhenti karena proses engine sebelumnya berhenti.",
                  updatedAt: now,
                  completedAt: now,
                }
              : entry;

          this.entries.set(recovered.jobId, recovered);
        }
      }

      this.persist();

      return this.entries.size;
    } catch {
      return 0;
    }
  }

  private persist(): void {
    const snapshot = this.getAll();

    this.saveQueue = this.saveQueue
      .then(async () => {
        await mkdir(STORE_DIRECTORY, { recursive: true });

        await writeFile(
          STORE_FILE,
          JSON.stringify(snapshot, null, 2),
          "utf8"
        );
      })
      .catch(() => {
        // Kegagalan penyimpanan tidak boleh menghentikan render.
      });
  }

  async flush(): Promise<void> {
    await this.saveQueue;
  }

  enqueue(jobId: string, projectId?: string): RenderProgressEntry {
    const entry: RenderProgressEntry = {
      jobId,
      projectId,
      status: "queued",
      progress: 0,
      updatedAt: Date.now(),
      message: "Menunggu antrean render",
    };

    this.entries.set(jobId, entry);
    this.notify(entry);
    this.persist();

    return { ...entry };
  }

  start(jobId: string, projectId?: string): RenderProgressEntry {
    const now = Date.now();

    const entry: RenderProgressEntry = {
      jobId,
      projectId,
      status: "rendering",
      progress: 0,
      startedAt: now,
      updatedAt: now,
      message: "Render dimulai",
    };

    this.entries.set(jobId, entry);
    this.notify(entry);
    this.persist();

    void projectEventBus.emit("render:started", {
      jobId,
      projectId,
      progress: 0,
      message: "Render dimulai",
      timestamp: now,
    });

    return { ...entry };
  }

  update(
    jobId: string,
    update: RenderProgressUpdate
  ): RenderProgressEntry | null {
    const current = this.entries.get(jobId);

    if (!current || current.status !== "rendering") {
      return null;
    }

    const progress = Math.max(
      current.progress,
      Math.min(100, Math.max(0, update.progress))
    );

    const entry: RenderProgressEntry = {
      ...current,
      ...update,
      progress,
      updatedAt: Date.now(),
    };

    this.entries.set(jobId, entry);
    this.notify(entry);
    this.persist();

    void projectEventBus.emit("render:progress", {
      jobId,
      projectId: entry.projectId,
      progress: entry.progress,
      message: entry.message,
      timestamp: entry.updatedAt,
      data: {
        renderedFrames: entry.renderedFrames,
        totalFrames: entry.totalFrames,
        encodedFrames: entry.encodedFrames,
      },
    });

    return { ...entry };
  }

  complete(jobId: string): RenderProgressEntry | null {
    return this.finish(jobId, "completed", "Render selesai");
  }

  fail(
    jobId: string,
    message = "Render gagal"
  ): RenderProgressEntry | null {
    return this.finish(jobId, "failed", message);
  }

  cancel(jobId: string): RenderProgressEntry | null {
    return this.finish(jobId, "cancelled", "Render dibatalkan");
  }

  private finish(
    jobId: string,
    status: "completed" | "failed" | "cancelled",
    message: string
  ): RenderProgressEntry | null {
    const current = this.entries.get(jobId);

    if (!current) return null;

    const now = Date.now();

    const entry: RenderProgressEntry = {
      ...current,
      status,
      progress: status === "completed" ? 100 : current.progress,
      message,
      updatedAt: now,
      completedAt: now,
    };

    this.entries.set(jobId, entry);
    this.notify(entry);
    this.persist();

    return { ...entry };
  }

  get(jobId: string): RenderProgressEntry | null {
    const entry = this.entries.get(jobId);
    return entry ? { ...entry } : null;
  }

  getAll(): RenderProgressEntry[] {
    return Array.from(this.entries.values()).map((entry) => ({
      ...entry,
    }));
  }

  getActive(): RenderProgressEntry[] {
    return this.getAll().filter(
      (entry) => entry.status === "rendering"
    );
  }

  getProgress(jobId: string): number {
    return this.entries.get(jobId)?.progress ?? 0;
  }

  subscribe(listener: RenderProgressListener): () => void {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  clear(jobId?: string): void {
    if (jobId) {
      this.entries.delete(jobId);
    } else {
      this.entries.clear();
    }

    this.persist();
  }

  private notify(entry: RenderProgressEntry): void {
    const snapshot = { ...entry };

    for (const listener of this.listeners) {
      try {
        listener(snapshot);
      } catch {
        // Error listener tidak boleh menghentikan render.
      }
    }
  }
}

export const renderProgressMonitor = new RenderProgressMonitor();
