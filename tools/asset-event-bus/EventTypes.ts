export type AssetEventName =
  | "job:queued"
  | "job:started"
  | "job:completed"
  | "job:failed"
  | "job:retry"
  | "job:cancelled"
  | "worker:started"
  | "worker:stopped"
  | "scheduler:triggered";

export interface AssetEvent<T = unknown> {
  id: string;
  name: AssetEventName;
  timestamp: string;
  payload: T;
}

export type AssetEventListener = (
  event: AssetEvent
) => void | Promise<void>;
