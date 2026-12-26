import type { NarrationSegment } from "./NarrationTypes";

export const NARRATION_PRESETS = {
  documentary: {
    volume: 1,
    fadeInFrames: 8,
    fadeOutFrames: 12,
    playbackRate: 1,
  },

  cinematic: {
    volume: 0.95,
    fadeInFrames: 15,
    fadeOutFrames: 20,
    playbackRate: 1,
  },

  dramatic: {
    volume: 1,
    fadeInFrames: 20,
    fadeOutFrames: 25,
    playbackRate: 0.95,
  },

  fastNarration: {
    volume: 1,
    fadeInFrames: 5,
    fadeOutFrames: 8,
    playbackRate: 1.08,
  },
};

export function applyNarrationPreset(
  segment: NarrationSegment,
  preset: keyof typeof NARRATION_PRESETS
): NarrationSegment {
  const settings = NARRATION_PRESETS[preset];

  return {
    ...segment,
    volume: segment.volume ?? settings.volume,
    fadeInFrames:
      segment.fadeInFrames ?? settings.fadeInFrames,
    fadeOutFrames:
      segment.fadeOutFrames ?? settings.fadeOutFrames,
    playbackRate:
      segment.playbackRate ?? settings.playbackRate,
  };
}
