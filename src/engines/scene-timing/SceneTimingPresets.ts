import type { SceneTimingConfig } from "./SceneTimingTypes";

export const SCENE_TIMING_PRESETS: Record<
  string,
  SceneTimingConfig
> = {
  documentary: {
    fps: 30,
    wordsPerMinute: 135,
    minimumDurationFrames: 90,
    maximumDurationFrames: 300,
    pauseBetweenScenesFrames: 12,
    narrationWeight: 1,
    subtitleWeight: 0.3,
  },

  cinematic: {
    fps: 30,
    wordsPerMinute: 115,
    minimumDurationFrames: 120,
    maximumDurationFrames: 360,
    pauseBetweenScenesFrames: 24,
    narrationWeight: 1,
    subtitleWeight: 0.4,
  },

  fast: {
    fps: 30,
    wordsPerMinute: 165,
    minimumDurationFrames: 60,
    maximumDurationFrames: 210,
    pauseBetweenScenesFrames: 6,
    narrationWeight: 1,
    subtitleWeight: 0.2,
  },

  educational: {
    fps: 30,
    wordsPerMinute: 110,
    minimumDurationFrames: 150,
    maximumDurationFrames: 420,
    pauseBetweenScenesFrames: 18,
    narrationWeight: 1,
    subtitleWeight: 0.5,
  },
};
