import type {
  RenderJob,
  RenderJobInput,
  RenderProgress,
} from "./RenderTypes";

const makeId = () =>
  `render_${Date.now()}_${globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 7)}`;

export class RenderJobQueue {
  private jobs = new Map<string, RenderJob>();
  private order: string[] = [];

  enqueue(input: RenderJobInput): RenderJob {
    const id = input.id || makeId();

    if (this.jobs.has(id)) {
      throw new Error(`Render job ${id} sudah ada.`);
    }

    const job: RenderJob = {
      id,
      input,
      status: "queued",
      progress: { progress: 0 },
      createdAt: Date.now(),
    };

    this.jobs.set(id, job);
    this.order.push(id);

    return job;
  }

  get(id: string): RenderJob | undefined {
    return this.jobs.get(id);
  }

  list(): RenderJob[] {
    return this.order
      .map((id) => this.jobs.get(id)!)
      .filter(Boolean);
  }

  claimNext(): RenderJob | undefined {
    const job = this.order
      .map((id) => this.jobs.get(id))
      .find((item) => item?.status === "queued");

    if (!job) return undefined;

    job.status = "rendering";
    job.startedAt = Date.now();

    return job;
  }

  updateProgress(id: string, progress: RenderProgress): void {
    const job = this.jobs.get(id);

    if (!job || job.status !== "rendering") return;

    job.progress = {
      ...progress,
      progress: Math.max(0, Math.min(1, progress.progress)),
    };
  }

  finish(
    id: string,
    status: "completed" | "failed" | "cancelled",
    error?: string
  ): RenderJob | undefined {
    const job = this.jobs.get(id);

    if (!job) return undefined;

    job.status = status;
    job.error = error;
    job.finishedAt = Date.now();

    if (status === "completed") {
      job.progress = {
        ...job.progress,
        progress: 1,
      };
    }

    return job;
  }

  remove(id: string): boolean {
    const job = this.jobs.get(id);

    if (!job || job.status === "rendering") return false;

    this.jobs.delete(id);
    this.order = this.order.filter((item) => item !== id);

    return true;
  }
}
