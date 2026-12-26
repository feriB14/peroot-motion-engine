export type ShutdownState =
  | "running"
  | "stopping"
  | "stopped";

export interface ShutdownResult {
  state: ShutdownState;
  completedTasks: number;
  failedTasks: number;
  errors: string[];
  finishedAt: string;
}

export type ShutdownTask = () => Promise<void> | void;
