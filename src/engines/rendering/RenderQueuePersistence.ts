export interface RenderQueueStorage {
  read(key: string): Promise<string | null>;
  write(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
}

interface QueueSnapshot<T> {
  version: 1;
  savedAt: number;
  revision: number;
  jobs: T[];
}

export class RenderQueuePersistence<T> {
  private revision = 0;

  constructor(
    private readonly storage: RenderQueueStorage,
    private readonly key = "peroot:render-queue"
  ) {}

  async save(jobs: T[]): Promise<void> {
    const snapshot: QueueSnapshot<T> = {
      version: 1,
      savedAt: Date.now(),
      revision: ++this.revision,
      jobs,
    };

    await this.storage.write(
      this.key,
      JSON.stringify(snapshot)
    );
  }

  async restore(): Promise<T[]> {
    const raw = await this.storage.read(this.key);

    if (!raw) return [];

    let snapshot: QueueSnapshot<T>;

    try {
      snapshot = JSON.parse(raw) as QueueSnapshot<T>;
    } catch {
      throw new Error("Render queue snapshot is corrupted.");
    }

    if (
      snapshot.version !== 1 ||
      !Array.isArray(snapshot.jobs) ||
      !Number.isSafeInteger(snapshot.revision)
    ) {
      throw new Error("Unsupported render queue snapshot.");
    }

    this.revision = snapshot.revision;
    return snapshot.jobs;
  }

  async getMetadata(): Promise<{
    savedAt: number;
    revision: number;
    jobCount: number;
  } | null> {
    const raw = await this.storage.read(this.key);
    if (!raw) return null;

    try {
      const snapshot = JSON.parse(raw) as QueueSnapshot<T>;

      if (
        snapshot.version !== 1 ||
        !Array.isArray(snapshot.jobs) ||
        !Number.isSafeInteger(snapshot.revision)
      ) {
        return null;
      }

      return {
        savedAt: snapshot.savedAt,
        revision: snapshot.revision,
        jobCount: snapshot.jobs.length,
      };
    } catch {
      return null;
    }
  }

  async clear(): Promise<void> {
    await this.storage.remove(this.key);
    this.revision = 0;
  }
}

export class MemoryRenderQueueStorage
  implements RenderQueueStorage {
  private data = new Map<string, string>();

  async read(key: string): Promise<string | null> {
    return this.data.get(key) ?? null;
  }

  async write(key: string, value: string): Promise<void> {
    this.data.set(key, value);
  }

  async remove(key: string): Promise<void> {
    this.data.delete(key);
  }
}
