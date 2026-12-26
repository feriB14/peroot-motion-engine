export type SceneTimingInput = {
  id: string;
  narrationText?: string;
  narrationDurationFrames?: number;
  subtitleText?: string;
  visualWeight?: "light" | "normal" | "heavy";
  minimumDurationFrames?: number;
  maximumDurationFrames?: number;
  pauseAfterFrames?: number;
};

export type SceneTimingConfig = {
  fps: number;
  wordsPerMinute: number;
  minimumDurationFrames: number;
  maximumDurationFrames: number;
  pauseBetweenScenesFrames: number;
  narrationWeight: number;
  subtitleWeight: number;
};

export type TimedScene = {
  id: string;
  startFrame: number;
  durationFrames: number;
  endFrame: number;
  narrationDurationFrames: number;
  estimatedReadingFrames: number;
  pauseAfterFrames: number;
};

export type SceneTimingResult = {
  scenes: TimedScene[];
  totalDurationFrames: number;
  totalDurationSeconds: number;
};
