import type {
  AssetJob,
  AssetJobInput,
} from "./AssetJobTypes";

export class AssetJobQueue {
  private jobs = new Map<string, AssetJob>();

  enqueue(input: AssetJobInput): AssetJob {
    const now = Date.now();

    const job: AssetJob = {
      id: createJobId(),
      type: input.type,
      assetId: input.assetId,
      payload: input.payload ?? {},
      status: "pending",
      priority: input.priority ?? 0,
      attempts: 0,
      maxAttempts: Math.max(1, input.maxAttempts ?? 3),
      createdAt: now,
      updatedAt: now,
      scheduledAt: input.scheduledAt ?? now,
    };

    this.jobs.set(job.id, job);
    return { ...job };
  }

  get(id: string): AssetJob | undefined {
    const job = this.jobs.get(id);
    return job ? { ...job } : undefined;
  }

  list(): AssetJob[] {
    return Array.from(this.jobs.values()).map((job) => ({
      ...job,
      payload: { ...job.payload },
    }));
  }

  getPending(): AssetJob[] {
    return this.list()
      .filter(
        (job) =>
          job.status === "pending" &&
          job.scheduledAt <= Date.now()
      )
      .sort(
        (a, b) =>
          b.priority - a.priority ||
          a.createdAt - b.createdAt
      );
  }

  claimNext(): AssetJob | undefined {
    const job = this.getPending()[0];
    if (!job) return undefined;

    return this.update(job.id, {
      status: "running",
      attempts: job.attempts + 1,
      startedAt: Date.now(),
      error: undefined,
    });
  }

  update(
    id: string,
    changes: Partial<AssetJob>
  ): AssetJob {
    const current = this.jobs.get(id);
    if (!current) throw new Error(`Job tidak ditemukan: ${id}`);

    const updated: AssetJob = {
      ...current,
      ...changes,
      id: current.id,
      updatedAt: Date.now(),
    };

    this.jobs.set(id, updated);
    return { ...updated };
  }

  remove(id: string): boolean {
    const job = this.jobs.get(id);
    if (!job || job.status === "running") return false;
    return this.jobs.delete(id);
  }

  clearCompleted(): number {
    let removed = 0;

    for (const [id, job] of this.jobs) {
      if (
        job.status === "completed" ||
        job.status === "cancelled"
      ) {
        this.jobs.delete(id);
        removed++;
      }
    }

    return removed;
  }

  restore(jobs: AssetJob[]): void {
    this.jobs.clear();

    for (const job of jobs) {
      if (job && typeof job.id === "string") {
        this.jobs.set(job.id, { ...job });
      }
    }
  }

  getStatistics() {
    const jobs = this.list();

    return {
      total: jobs.length,
      pending: jobs.filter((j) => j.status === "pending").length,
      running: jobs.filter((j) => j.status === "running").length,
      completed: jobs.filter((j) => j.status === "completed").length,
      failed: jobs.filter((j) => j.status === "failed").length,
      cancelled: jobs.filter((j) => j.status === "cancelled").length,
    };
  }
}

function createJobId(): string {
  return `job_${Date.now().toString(36)}_${globalThis.crypto.randomUUID().replace(/-/g, '')
    .slice(2, 10)}`;
}
