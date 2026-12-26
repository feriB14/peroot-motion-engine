import {
  AudioConfig,
} from "./AudioTypes";

export const AUDIO_PRESETS: Record<
  string,
  Partial<AudioConfig>
> = {
  documentaryMusic: {
    category: "music",
    volume: 0.18,
    fadeInFrames: 60,
    fadeOutFrames: 60,
    loop: true,
  },

  cinematicMusic: {
    category: "music",
    volume: 0.28,
    fadeInFrames: 45,
    fadeOutFrames: 60,
  },

  narration: {
    category: "narration",
    volume: 1,
    fadeInFrames: 5,
    fadeOutFrames: 10,
  },

  impactSfx: {
    category: "sfx",
    volume: 0.8,
    fadeInFrames: 2,
    fadeOutFrames: 10,
  },

  ambientSfx: {
    category: "sfx",
    volume: 0.35,
    fadeInFrames: 20,
    fadeOutFrames: 30,
    loop: true,
  },
};
