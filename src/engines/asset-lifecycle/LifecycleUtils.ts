import {
  LIFECYCLE_TRANSITIONS
} from "./LifecyclePresets";

import type {
  AssetLifecycleStatus,
  LifecycleAsset,
  LifecycleEvent
} from "./LifecycleTypes";

export function canTransition(
  from: AssetLifecycleStatus,
  to: AssetLifecycleStatus
): boolean {
  return LIFECYCLE_TRANSITIONS[from].includes(to);
}

export function createLifecycleEvent(
  from: AssetLifecycleStatus | undefined,
  to: AssetLifecycleStatus,
  reason?: string
): LifecycleEvent {
  return {
    action: from
      ? `${from}_to_${to}`
      : `created_as_${to}`,
    from,
    to,
    timestamp: new Date().toISOString(),
    reason
  };
}

export function isUsableAsset(
  asset: LifecycleAsset
): boolean {
  return asset.status === "active";
}

export function getLifecycleAge(
  asset: LifecycleAsset
): number {
  return Math.max(
    0,
    Date.now() - new Date(asset.createdAt).getTime()
  );
}
