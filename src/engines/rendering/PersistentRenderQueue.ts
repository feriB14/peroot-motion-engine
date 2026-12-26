import {
  RenderQueuePersistence,
} from "./RenderQueuePersistence";

export interface PersistentQueueItem {
  id: string;
}

export interface PersistentQueueOptions<T> {
  validate?: (item: unknown) => item is T;
  onRestore?: (items: T[]) => void | Promise<void>;
}

export class PersistentRenderQueue<
  T extends PersistentQueueItem
> {
  private items: T[] = [];
  private writeChain: Promise<void> = Promise.resolve();
  private initialized = false;

  constructor(
    private readonly persistence: RenderQueuePersistence<T>,
    private readonly options: PersistentQueueOptions<T> = {}
  ) {}

  async initialize(): Promise<T[]> {
    if (this.initialized) return this.getAll();

    const restored = await this.persistence.restore();

    this.items = restored.filter(item =>
      this.options.validate
        ? this.options.validate(item)
        : Boolean(item && typeof item.id === "string")
    );

    this.initialized = true;

    await this.options.onRestore?.(this.getAll());

    if (this.items.length !== restored.length) {
      await this.persist();
    }

    return this.getAll();
  }

  async enqueue(item: T): Promise<boolean> {
    this.ensureInitialized();

    if (this.items.some(existing => existing.id === item.id)) {
      return false;
    }

    this.items.push(item);
    await this.persist();
    return true;
  }

  async enqueueMany(items: T[]): Promise<number> {
    this.ensureInitialized();

    const ids = new Set(this.items.map(item => item.id));
    let added = 0;

    for (const item of items) {
      if (!item.id || ids.has(item.id)) continue;

      ids.add(item.id);
      this.items.push(item);
      added++;
    }

    if (added > 0) await this.persist();

    return added;
  }

  async update(item: T): Promise<boolean> {
    this.ensureInitialized();

    const index = this.items.findIndex(
      existing => existing.id === item.id
    );

    if (index < 0) return false;

    this.items[index] = item;
    await this.persist();
    return true;
  }

  async remove(id: string): Promise<boolean> {
    this.ensureInitialized();

    const index = this.items.findIndex(item => item.id === id);
    if (index < 0) return false;

    this.items.splice(index, 1);
    await this.persist();
    return true;
  }

  get(id: string): T | undefined {
    return this.items.find(item => item.id === id);
  }

  getAll(): T[] {
    return this.items.map(item => ({ ...item }));
  }

  getPendingCount(): number {
    return this.items.length;
  }

  async clear(): Promise<void> {
    this.ensureInitialized();
    this.items = [];
    await this.persist();
  }

  async flush(): Promise<void> {
    await this.writeChain;
  }

  private async persist(): Promise<void> {
    const snapshot = this.getAll();

    this.writeChain = this.writeChain.then(
      () => this.persistence.save(snapshot)
    );

    await this.writeChain;
  }

  private ensureInitialized(): void {
    if (!this.initialized) {
      throw new Error(
        "PersistentRenderQueue must be initialized first."
      );
    }
  }
}
