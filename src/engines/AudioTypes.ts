export type AudioCategory =
  | "music"
  | "narration"
  | "sfx";

export type AudioConfig = {
  id: string;
  src: string;
  category: AudioCategory;

  startFrame?: number;
  durationFrames?: number;

  volume?: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;

  loop?: boolean;
  playbackRate?: number;
};
