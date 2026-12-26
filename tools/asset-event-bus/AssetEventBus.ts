import type {
  AssetEvent,
  AssetEventName,
  AssetEventListener
} from "./EventTypes";

export class AssetEventBus {
  private listeners = new Map<
    AssetEventName,
    Set<AssetEventListener>
  >();

  private history: AssetEvent[] = [];

  on(
    name: AssetEventName,
    listener: AssetEventListener
  ): () => void {
    if (!this.listeners.has(name)) {
      this.listeners.set(name, new Set());
    }

    this.listeners.get(name)!.add(listener);

    return () => this.off(name, listener);
  }

  off(
    name: AssetEventName,
    listener: AssetEventListener
  ): void {
    this.listeners.get(name)?.delete(listener);
  }

  async emit<T>(
    name: AssetEventName,
    payload: T
  ): Promise<AssetEvent<T>> {
    const event: AssetEvent<T> = {
      id: `event_${Date.now()}_${Math.random()
        .toString(36).slice(2, 8)}`,
      name,
      timestamp: new Date().toISOString(),
      payload
    };

    this.history.push(event);

    const listeners = Array.from(
      this.listeners.get(name) ?? []
    );

    const results = await Promise.allSettled(
      listeners.map(listener =>
        listener(event as AssetEvent)
      )
    );

    const errors = results.filter(
      result => result.status === "rejected"
    );

    if (errors.length > 0) {
      throw new Error(
        `${errors.length} event listener gagal memproses ${name}.`
      );
    }

    return event;
  }

  getHistory(): AssetEvent[] {
    return [...this.history];
  }

  clearHistory(): void {
    this.history = [];
  }

  removeAllListeners(name?: AssetEventName): void {
    if (name) {
      this.listeners.delete(name);
    } else {
      this.listeners.clear();
    }
  }
}
