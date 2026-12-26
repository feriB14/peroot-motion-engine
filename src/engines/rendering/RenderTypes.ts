export type RenderCodec = "h264" | "h265" | "vp8" | "vp9";
export type RenderQuality = "draft" | "standard" | "high" | "ultra";
export type RenderStatus = "queued" | "rendering" | "completed" | "failed" | "cancelled";

export type RenderProfile = {
  quality: RenderQuality;
  codec: RenderCodec;
  crf: number;
  scale: number;
  concurrency: number;
  pixelFormat: "yuv420p" | "yuv444p";
};

export type RenderJobInput = {
  id?: string;
  serveUrl: string;
  compositionId: string;
  outputLocation: string;
  inputProps?: Record<string, unknown>;
  profile?: Partial<RenderProfile>;
};

export type RenderProgress = {
  progress: number;
  renderedFrames?: number;
  encodedFrames?: number;
  stitchStage?: string;
  message?: string;
};

export type RenderJob = {
  id: string;
  input: RenderJobInput;
  status: RenderStatus;
  progress: RenderProgress;
  createdAt: number;
  startedAt?: number;
  finishedAt?: number;
  error?: string;
};

export type RenderResult = {
  jobId: string;
  status: "completed" | "failed" | "cancelled";
  outputLocation: string;
  durationMs: number;
  error?: string;
};

export type RenderAdapterInput = {
  serveUrl: string;
  compositionId: string;
  outputLocation: string;
  inputProps: Record<string, unknown>;
  profile: RenderProfile;
  signal: AbortSignal;
  onProgress: (progress: RenderProgress) => void;
};

export interface RenderAdapter {
  render(input: RenderAdapterInput): Promise<void>;
}
