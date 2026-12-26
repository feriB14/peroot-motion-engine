import type { AssetLifecycleStatus } from "./LifecycleTypes";

export const LIFECYCLE_TRANSITIONS: Record<
  AssetLifecycleStatus,
  AssetLifecycleStatus[]
> = {
  created: ["active", "archived", "deleted"],
  active: ["deprecated", "archived", "deleted"],
  deprecated: ["active", "archived", "deleted"],
  archived: ["active", "deleted"],
  deleted: []
};

export const LIFECYCLE_PRESETS = {
  standard: {
    initialStatus: "created" as AssetLifecycleStatus,
    keepHistory: true,
    maxHistory: 100
  },

  archival: {
    initialStatus: "created" as AssetLifecycleStatus,
    keepHistory: true,
    maxHistory: 500
  }
};
