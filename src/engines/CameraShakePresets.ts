import {CameraShakeConfig} from "./CameraShakeTypes";

export const CAMERA_SHAKE_PRESETS: Record<string, CameraShakeConfig> = {
  impact: {
    type: "impact",
    durationFrames: 18,
    intensity: 18,
    frequency: 0.9,
    decay: 0.85,
    rotationIntensity: 1.2,
  },

  explosion: {
    type: "explosion",
    durationFrames: 45,
    intensity: 28,
    frequency: 0.65,
    decay: 0.94,
    rotationIntensity: 2,
  },

  earthquake: {
    type: "earthquake",
    durationFrames: 120,
    intensity: 14,
    frequency: 0.45,
    decay: 0.995,
    rotationIntensity: 0.8,
  },

  handheld: {
    type: "handheld",
    durationFrames: 300,
    intensity: 2.5,
    frequency: 0.2,
    decay: 1,
    rotationIntensity: 0.3,
  },

  rumble: {
    type: "rumble",
    durationFrames: 60,
    intensity: 6,
    frequency: 0.35,
    decay: 0.97,
    rotationIntensity: 0.5,
  },
};
