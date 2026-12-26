export type NarrationSegment = {
  id: string;
  src: string;
  text: string;
  startFrame: number;
  durationFrames: number;
  volume?: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  playbackRate?: number;
};

export type NarrationConfig = {
  segments: NarrationSegment[];
  defaultVolume?: number;
  enabled?: boolean;
};

export type NarrationEngineProps = {
  segments: NarrationSegment[];
  defaultVolume?: number;
  enabled?: boolean;
};

export type NarrationSubtitleCue = {
  id: string;
  text: string;
  startFrame: number;
  endFrame: number;
};
