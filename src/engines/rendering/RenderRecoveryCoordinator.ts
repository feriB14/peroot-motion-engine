import { PersistentRenderQueue } from "./PersistentRenderQueue";
import { RenderRecoveryManager } from "./RenderRecoveryManager";

export interface RenderRecoveryHooks<T> {
  onQueued?: (item: T) => void | Promise<void>;
  onStarted?: (item: T) => void | Promise<void>;
  onCompleted?: (item: T) => void | Promise<void>;
  onFailed?: (item: T, error: string) => void | Promise<void>;
  onExhausted?: (item: T, error: string) => void | Promise<void>;
}

export class RenderRecoveryCoordinator<T extends { id: string }> {
  private active = new Set<string>();

  constructor(
    private readonly queue: PersistentRenderQueue<T>,
    private readonly recovery: RenderRecoveryManager,
    private readonly hooks: RenderRecoveryHooks<T> = {}
  ) {}

  async initialize(): Promise<T[]> {
    return this.queue.initialize();
  }

  async enqueue(item: T): Promise<boolean> {
    const added = await this.queue.enqueue(item);
    if (added) await this.hooks.onQueued?.(item);
    return added;
  }

  async start(id: string): Promise<T | undefined> {
    if (this.active.has(id)) return undefined;

    const item = this.queue.get(id);
    if (!item) return undefined;

    const record = this.recovery.get(id);

    if (record) {
      if (record.status !== "pending") return undefined;
      if (!this.recovery.beginRetry(id)) return undefined;
    }

    this.active.add(id);
    await this.hooks.onStarted?.(item);
    return item;
  }

  async complete(id: string): Promise<boolean> {
    const item = this.queue.get(id);
    if (!item) return false;

    this.active.delete(id);

    const record = this.recovery.get(id);
    if (record?.status === "retrying") {
      this.recovery.markRecovered(id);
    }

    await this.queue.remove(id);
    await this.hooks.onCompleted?.(item);
    return true;
  }

  async fail(id: string, error: unknown): Promise<boolean> {
    const item = this.queue.get(id);
    if (!item) return false;

    this.active.delete(id);

    const message =
      error instanceof Error ? error.message : String(error);

    this.recovery.recordFailure(id, message);

    const record = this.recovery.get(id);

    if (record?.status === "exhausted") {
      await this.queue.remove(id);
      await this.hooks.onExhausted?.(item, message);
    } else {
      await this.hooks.onFailed?.(item, message);
    }

    return true;
  }

  getReadyRetries(): T[] {
    return this.recovery
      .getReadyRetries()
      .map(record => this.queue.get(record.jobId))
      .filter((item): item is T => item !== undefined);
  }

  getActiveIds(): string[] {
    return Array.from(this.active);
  }

  getPendingCount(): number {
    return this.queue.getPendingCount();
  }

  getAll(): T[] {
    return this.queue.getAll();
  }

  async flush(): Promise<void> {
    await this.queue.flush();
  }
}
