import { FileRenderQueueStorage } from "./FileRenderQueueStorage";
import { RenderQueuePersistence } from "./RenderQueuePersistence";
import { PersistentRenderQueue } from "./PersistentRenderQueue";
import { RenderRecoveryManager } from "./RenderRecoveryManager";
import {
  RenderRecoveryCoordinator,
  type RenderRecoveryHooks,
} from "./RenderRecoveryCoordinator";
import type { ProjectLifecycleManager } from "../core/ProjectLifecycleManager";

export interface PersistentRenderServiceOptions<T extends { id: string }> {
  storagePath: string;
  hooks?: RenderRecoveryHooks<T>;
}

export interface ProjectLifecycleBinding<
  T extends { id: string },
  P extends { id: string }
> {
  manager: ProjectLifecycleManager<P>;
  resolveProject: (job: T) => P | undefined;
}

export function createProjectLifecycleHooks<
  T extends { id: string },
  P extends { id: string }
>(
  binding: ProjectLifecycleBinding<T, P>
): RenderRecoveryHooks<T> {
  const { manager, resolveProject } = binding;

  const ensureProject = (job: T): P | undefined => {
    const project = resolveProject(job);
    if (!project) return undefined;

    if (!manager.get(project.id)) {
      manager.initialize(project);
    }

    return project;
  };

  return {
    onQueued: job => {
      const project = ensureProject(job);
      if (!project) return;

      const state = manager.get(project.id)?.state;

      if (state === "draft") {
        manager.enqueue(project.id);
      } else if (state === "failed" || state === "cancelled") {
        manager.retry(project.id);
      }
    },

    onStarted: job => {
      const project = ensureProject(job);
      if (!project) return;

      if (manager.get(project.id)?.state === "queued") {
        manager.start(project.id);
      }
    },

    onCompleted: job => {
      const project = ensureProject(job);
      if (!project) return;

      if (manager.get(project.id)?.state === "processing") {
        manager.complete(project.id);
      }
    },

    onFailed: (job, error) => {
      const project = ensureProject(job);
      if (!project) return;

      if (manager.get(project.id)?.state === "processing") {
        manager.fail(project.id, error);
      }
    },

    onExhausted: (job, error) => {
      const project = ensureProject(job);
      if (!project) return;

      if (manager.get(project.id)?.state === "processing") {
        manager.fail(project.id, error);
      }
    },
  };
}

export class PersistentRenderService<T extends { id: string }> {
  readonly storage: FileRenderQueueStorage;
  readonly persistence: RenderQueuePersistence<T>;
  readonly queue: PersistentRenderQueue<T>;
  readonly recovery: RenderRecoveryManager;
  readonly coordinator: RenderRecoveryCoordinator<T>;

  constructor(options: PersistentRenderServiceOptions<T>) {
    this.storage = new FileRenderQueueStorage(options.storagePath);
    this.persistence = new RenderQueuePersistence<T>(this.storage);
    this.queue = new PersistentRenderQueue<T>(this.persistence);
    this.recovery = new RenderRecoveryManager();
    this.coordinator = new RenderRecoveryCoordinator(
      this.queue,
      this.recovery,
      options.hooks
    );
  }

  initialize(): Promise<T[]> {
    return this.coordinator.initialize();
  }

  enqueue(job: T): Promise<boolean> {
    return this.coordinator.enqueue(job);
  }

  start(jobId: string): Promise<T | undefined> {
    return this.coordinator.start(jobId);
  }

  complete(jobId: string): Promise<boolean> {
    return this.coordinator.complete(jobId);
  }

  fail(jobId: string, error: unknown): Promise<boolean> {
    return this.coordinator.fail(jobId, error);
  }

  getReadyRetries(): T[] {
    return this.coordinator.getReadyRetries();
  }

  getAll(): T[] {
    return this.coordinator.getAll();
  }

  getPendingCount(): number {
    return this.coordinator.getPendingCount();
  }

  flush(): Promise<void> {
    return this.coordinator.flush();
  }
}
