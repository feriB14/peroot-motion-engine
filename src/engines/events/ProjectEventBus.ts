import type {
  ProjectEvent,
  ProjectEventListener,
  ProjectEventName,
  ProjectEventPayload,
} from "./ProjectEventTypes";

export class ProjectEventBus {
  private listeners = new Map<
    ProjectEventName,
    Set<ProjectEventListener>
  >();

  private history: ProjectEvent[] = [];
  private sequence = 0;

  on(
    name: ProjectEventName,
    listener: ProjectEventListener
  ): () => void {
    let group = this.listeners.get(name);

    if (!group) {
      group = new Set();
      this.listeners.set(name, group);
    }

    group.add(listener);

    return () => this.off(name, listener);
  }

  once(
    name: ProjectEventName,
    listener: ProjectEventListener
  ): () => void {
    let unsubscribe = () => {};

    const wrapped: ProjectEventListener = async (event) => {
      unsubscribe();
      await listener(event);
    };

    unsubscribe = this.on(name, wrapped);
    return unsubscribe;
  }

  off(
    name: ProjectEventName,
    listener: ProjectEventListener
  ): void {
    const group = this.listeners.get(name);

    if (!group) return;

    group.delete(listener);

    if (group.size === 0) {
      this.listeners.delete(name);
    }
  }

  async emit(
    name: ProjectEventName,
    payload: Partial<ProjectEventPayload> = {}
  ): Promise<ProjectEvent> {
    const event: ProjectEvent = {
      id: `event-${Date.now()}-${++this.sequence}`,
      name,
      payload: {
        ...payload,
        timestamp: Date.now(),
      },
    };

    this.history.push(event);

    const group = this.listeners.get(name);

    if (group) {
      const results = await Promise.allSettled(
        Array.from(group).map(listener => listener(event))
      );

      for (const result of results) {
        if (result.status === "rejected") {
          console.error(
            "[PERoot EventBus] Listener error:",
            result.reason
          );
        }
      }
    }

    return event;
  }

  getHistory(limit?: number): ProjectEvent[] {
    const items = [...this.history];

    return limit === undefined
      ? items
      : items.slice(-Math.max(0, limit));
  }

  clearHistory(): void {
    this.history = [];
  }

  clearListeners(): void {
    this.listeners.clear();
  }

  listenerCount(name?: ProjectEventName): number {
    if (name) return this.listeners.get(name)?.size ?? 0;

    let total = 0;

    for (const group of this.listeners.values()) {
      total += group.size;
    }

    return total;
  }
}

export const projectEventBus = new ProjectEventBus();
