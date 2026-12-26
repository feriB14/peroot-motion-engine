import {EffectConfig, EffectsConfig} from "./EffectsTypes";

export const EFFECT_PRESETS: Record<string, EffectsConfig> = {
  cinematic: {
    effects: [
      {type: "contrast", value: 1.15},
      {type: "saturate", value: 0.85},
      {type: "brightness", value: 0.95},
    ],
  },

  vintage: {
    effects: [
      {type: "sepia", value: 0.65},
      {type: "contrast", value: 1.1},
      {type: "saturate", value: 0.8},
    ],
  },

  monochrome: {
    effects: [
      {type: "grayscale", value: 1},
      {type: "contrast", value: 1.2},
    ],
  },

  dreamy: {
    effects: [
      {type: "blur", value: 1.5},
      {type: "brightness", value: 1.1},
      {type: "saturate", value: 1.2},
    ],
  },

  neon: {
    effects: [
      {type: "glow", color: "#00c8ff", intensity: 0.8, blur: 18},
      {type: "contrast", value: 1.2},
      {type: "saturate", value: 1.4},
    ],
  },

  dramatic: {
    effects: [
      {type: "shadow", color: "#000000", blur: 12, x: 0, y: 8},
      {type: "contrast", value: 1.3},
      {type: "brightness", value: 0.9},
    ],
  },
};

export const FLASH_EFFECT: EffectConfig = {
  type: "flash",
  color: "#ffffff",
  intensity: 1,
  durationFrames: 8,
};
