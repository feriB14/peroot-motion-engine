import type { VideoProject } from "../VideoTypes";

export type AudioPreparationWarning = {
  audioId: string;
  message: string;
};

export type AudioPreparationResult = {
  project: VideoProject;
  processedTracks: number;
  warnings: AudioPreparationWarning[];
};

export type AudioPreparationOptions = {
  strict?: boolean;
  normalizeVolume?: boolean;
  validateSources?: boolean;
};
