export type RenderProgressStatus =
  | "queued"
  | "rendering"
  | "completed"
  | "failed"
  | "cancelled";

export type RenderProgressEntry = {
  jobId: string;
  projectId?: string;
  status: RenderProgressStatus;
  progress: number;
  renderedFrames?: number;
  totalFrames?: number;
  encodedFrames?: number;
  message?: string;
  startedAt?: number;
  updatedAt: number;
  completedAt?: number;
};

export type RenderProgressUpdate = {
  progress: number;
  renderedFrames?: number;
  totalFrames?: number;
  encodedFrames?: number;
  message?: string;
};

export type RenderProgressListener = (
  entry: RenderProgressEntry
) => void;
