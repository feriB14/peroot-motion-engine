import { ProjectStateRegistry } from "./ProjectStateRegistry";

export type ProjectLifecycleState =
  | "draft"
  | "queued"
  | "processing"
  | "completed"
  | "failed"
  | "cancelled";

export interface ProjectLifecycleRecord {
  projectId: string;
  state: ProjectLifecycleState;
  updatedAt: number;
  error?: string;
}

export interface ProjectLifecycleEvent {
  projectId: string;
  previous: ProjectLifecycleState;
  current: ProjectLifecycleState;
  timestamp: number;
  error?: string;
}

type LifecycleListener = (
  event: ProjectLifecycleEvent
) => void;

const transitions: Record<
  ProjectLifecycleState,
  ProjectLifecycleState[]
> = {
  draft: ["queued", "cancelled"],
  queued: ["processing", "cancelled", "failed"],
  processing: ["completed", "failed", "cancelled"],
  completed: [],
  failed: ["queued"],
  cancelled: ["queued"],
};

export class ProjectLifecycleManager<
  T extends { id: string }
> {
  private records = new Map<string, ProjectLifecycleRecord>();
  private listeners = new Set<LifecycleListener>();

  constructor(
    private readonly registry: ProjectStateRegistry<T>
  ) {}

  initialize(project: T): ProjectLifecycleRecord {
    if (this.records.has(project.id)) {
      throw new Error(`Lifecycle already exists: ${project.id}`);
    }

    if (!this.registry.has(project.id)) {
      this.registry.register(project);
    }

    const record: ProjectLifecycleRecord = {
      projectId: project.id,
      state: "draft",
      updatedAt: Date.now(),
    };

    this.records.set(project.id, record);
    return { ...record };
  }

  transition(
    projectId: string,
    next: ProjectLifecycleState,
    error?: string
  ): ProjectLifecycleRecord {
    const record = this.records.get(projectId);

    if (!record) {
      throw new Error(`Lifecycle not found: ${projectId}`);
    }

    if (!transitions[record.state].includes(next)) {
      throw new Error(
        `Invalid transition: ${record.state} -> ${next}`
      );
    }

    if (next === "failed" && !error) {
      throw new Error("Failure reason is required.");
    }

    const previous = record.state;
    const timestamp = Date.now();

    const updated: ProjectLifecycleRecord = {
      projectId,
      state: next,
      updatedAt: timestamp,
      ...(next === "failed" ? { error } : {}),
    };

    this.records.set(projectId, updated);

    const event: ProjectLifecycleEvent = {
      projectId,
      previous,
      current: next,
      timestamp,
      ...(error ? { error } : {}),
    };

    for (const listener of this.listeners) {
      try {
        listener(event);
      } catch {
        // Listener errors do not interrupt lifecycle transitions.
      }
    }

    return { ...updated };
  }

  enqueue(projectId: string): ProjectLifecycleRecord {
    return this.transition(projectId, "queued");
  }

  start(projectId: string): ProjectLifecycleRecord {
    return this.transition(projectId, "processing");
  }

  complete(projectId: string): ProjectLifecycleRecord {
    return this.transition(projectId, "completed");
  }

  fail(projectId: string, error: string): ProjectLifecycleRecord {
    return this.transition(projectId, "failed", error);
  }

  cancel(projectId: string): ProjectLifecycleRecord {
    return this.transition(projectId, "cancelled");
  }

  retry(projectId: string): ProjectLifecycleRecord {
    const record = this.records.get(projectId);

    if (!record || !["failed", "cancelled"].includes(record.state)) {
      throw new Error(`Project cannot be retried: ${projectId}`);
    }

    return this.transition(projectId, "queued");
  }

  get(projectId: string): ProjectLifecycleRecord | undefined {
    const record = this.records.get(projectId);
    return record ? { ...record } : undefined;
  }

  getAll(): ProjectLifecycleRecord[] {
    return Array.from(this.records.values()).map(
      record => ({ ...record })
    );
  }

  getByState(
    state: ProjectLifecycleState
  ): ProjectLifecycleRecord[] {
    return this.getAll().filter(record => record.state === state);
  }

  subscribe(listener: LifecycleListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  remove(projectId: string): boolean {
    return this.records.delete(projectId);
  }
}
