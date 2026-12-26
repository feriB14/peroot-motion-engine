export type ProjectEventName =
  | "project:submitted"
  | "project:validated"
  | "bundle:started"
  | "bundle:completed"
  | "render:queued"
  | "render:started"
  | "render:progress"
  | "render:completed"
  | "render:failed"
  | "render:cancelled"
  | "system:error";

export type ProjectEventPayload = {
  projectId?: string;
  jobId?: string;
  progress?: number;
  message?: string;
  timestamp: number;
  data?: Record<string, unknown>;
};

export type ProjectEvent = {
  id: string;
  name: ProjectEventName;
  payload: ProjectEventPayload;
};

export type ProjectEventListener = (
  event: ProjectEvent
) => void | Promise<void>;
