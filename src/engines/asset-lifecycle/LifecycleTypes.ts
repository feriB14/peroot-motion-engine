export type AssetLifecycleStatus =
  | "created"
  | "active"
  | "deprecated"
  | "archived"
  | "deleted";

export interface LifecycleEvent {
  action: string;
  from?: AssetLifecycleStatus;
  to: AssetLifecycleStatus;
  timestamp: string;
  reason?: string;
}

export interface LifecycleAsset {
  id: string;
  name: string;
  path: string;
  status: AssetLifecycleStatus;
  createdAt: string;
  updatedAt: string;
  history: LifecycleEvent[];
}

export interface LifecycleTransition {
  from: AssetLifecycleStatus;
  to: AssetLifecycleStatus;
}

export interface LifecycleSummary {
  total: number;
  created: number;
  active: number;
  deprecated: number;
  archived: number;
  deleted: number;
}
