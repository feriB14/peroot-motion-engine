export type AudioExportFormat = "wav" | "mp3" | "aac" | "flac";

export type AudioExportConfig = {
  format: AudioExportFormat;
  sampleRate: number;
  channels: 1 | 2;
  bitrate?: number;
  bitDepth?: 16 | 24 | 32;
  normalize?: boolean;
  includeMusic?: boolean;
  includeNarration?: boolean;
  includeSfx?: boolean;
  outputPath: string;
};

export type AudioExportTrack = {
  id: string;
  category: "music" | "narration" | "sfx";
  src: string;
  startFrame: number;
  durationFrames: number;
  volume: number;
  playbackRate: number;
  loop: boolean;
};

export type AudioExportManifest = {
  projectId: string;
  fps: number;
  totalFrames: number;
  durationSeconds: number;
  config: AudioExportConfig;
  tracks: AudioExportTrack[];
  createdAt: string;
};

export type AudioExportValidation = {
  valid: boolean;
  errors: string[];
  warnings: string[];
};

export type AudioExportPlan = {
  manifest: AudioExportManifest;
  validation: AudioExportValidation;
  encoder: string;
  arguments: string[];
  outputPath: string;
};
