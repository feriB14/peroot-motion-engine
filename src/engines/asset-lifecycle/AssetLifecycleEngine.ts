import {
  LIFECYCLE_PRESETS
} from "./LifecyclePresets";

import {
  canTransition,
  createLifecycleEvent
} from "./LifecycleUtils";

import type {
  AssetLifecycleStatus,
  LifecycleAsset,
  LifecycleSummary
} from "./LifecycleTypes";

export class AssetLifecycleEngine {
  private assets = new Map<string, LifecycleAsset>();

  constructor(
    private maxHistory = LIFECYCLE_PRESETS.standard.maxHistory
  ) {}

  register(
    input: {
      id: string;
      name: string;
      path: string;
    }
  ): LifecycleAsset {
    if (this.assets.has(input.id)) {
      throw new Error(`Aset sudah terdaftar: ${input.id}`);
    }

    const now = new Date().toISOString();

    const asset: LifecycleAsset = {
      ...input,
      status: "created",
      createdAt: now,
      updatedAt: now,
      history: [
        createLifecycleEvent(undefined, "created")
      ]
    };

    this.assets.set(asset.id, asset);

    return asset;
  }

  transition(
    id: string,
    nextStatus: AssetLifecycleStatus,
    reason?: string
  ): LifecycleAsset {
    const asset = this.requireAsset(id);

    if (!canTransition(asset.status, nextStatus)) {
      throw new Error(
        `Transisi tidak diizinkan: ${asset.status} -> ${nextStatus}`
      );
    }

    const previousStatus = asset.status;

    asset.status = nextStatus;
    asset.updatedAt = new Date().toISOString();

    asset.history.push(
      createLifecycleEvent(
        previousStatus,
        nextStatus,
        reason
      )
    );

    if (asset.history.length > this.maxHistory) {
      asset.history.splice(
        0,
        asset.history.length - this.maxHistory
      );
    }

    return asset;
  }

  get(id: string): LifecycleAsset | undefined {
    return this.assets.get(id);
  }

  getAll(): LifecycleAsset[] {
    return Array.from(this.assets.values());
  }

  getByStatus(
    status: AssetLifecycleStatus
  ): LifecycleAsset[] {
    return this.getAll().filter(
      asset => asset.status === status
    );
  }

  getSummary(): LifecycleSummary {
    const assets = this.getAll();

    return {
      total: assets.length,
      created: assets.filter(a => a.status === "created").length,
      active: assets.filter(a => a.status === "active").length,
      deprecated: assets.filter(a => a.status === "deprecated").length,
      archived: assets.filter(a => a.status === "archived").length,
      deleted: assets.filter(a => a.status === "deleted").length
    };
  }

  removeRecord(id: string): boolean {
    return this.assets.delete(id);
  }

  private requireAsset(id: string): LifecycleAsset {
    const asset = this.assets.get(id);

    if (!asset) {
      throw new Error(`Aset tidak ditemukan: ${id}`);
    }

    return asset;
  }
}
