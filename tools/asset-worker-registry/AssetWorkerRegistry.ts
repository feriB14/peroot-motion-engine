import type {
  AssetOperationType
} from "../asset-operation-queue/QueueTypes";

import type {
  AssetJobHandler
} from "../asset-job-handler/HandlerTypes";

import type {
  WorkerRegistration
} from "./WorkerRegistryTypes";

export class AssetWorkerRegistry {
  private workers = new Map<
    AssetOperationType,
    WorkerRegistration
  >();

  register(
    type: AssetOperationType,
    handler: AssetJobHandler
  ): void {
    this.workers.set(type, {
      type,
      handler,
      enabled: true,
      registeredAt: new Date().toISOString()
    });
  }

  unregister(type: AssetOperationType): boolean {
    return this.workers.delete(type);
  }

  get(
    type: AssetOperationType
  ): WorkerRegistration | undefined {
    return this.workers.get(type);
  }

  getHandler(
    type: AssetOperationType
  ): AssetJobHandler | undefined {
    const worker = this.workers.get(type);

    if (!worker?.enabled) {
      return undefined;
    }

    return worker.handler;
  }

  setEnabled(
    type: AssetOperationType,
    enabled: boolean
  ): boolean {
    const worker = this.workers.get(type);

    if (!worker) {
      return false;
    }

    worker.enabled = enabled;
    return true;
  }

  getAll(): WorkerRegistration[] {
    return Array.from(this.workers.values());
  }

  has(type: AssetOperationType): boolean {
    return this.workers.has(type);
  }

  clear(): void {
    this.workers.clear();
  }
}
