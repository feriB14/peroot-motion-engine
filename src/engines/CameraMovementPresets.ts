import {
  CameraMovementConfig,
} from "./CameraMovementTypes";

export const CAMERA_MOVEMENT_PRESETS: Record<
  string,
  CameraMovementConfig
> = {
  cinematicZoom: {
    keyframes: [
      {
        frame: 0,
        zoom: 1,
      },
      {
        frame: 90,
        zoom: 1.8,
      },
    ],
  },

  panRight: {
    keyframes: [
      {
        frame: 0,
        x: -300,
      },
      {
        frame: 90,
        x: 300,
      },
    ],
  },

  panLeft: {
    keyframes: [
      {
        frame: 0,
        x: 300,
      },
      {
        frame: 90,
        x: -300,
      },
    ],
  },

  cinematicReveal: {
    keyframes: [
      {
        frame: 0,
        x: 0,
        y: 150,
        zoom: 1.8,
        rotation: -3,
      },
      {
        frame: 90,
        x: 0,
        y: 0,
        zoom: 1,
        rotation: 0,
      },
    ],
  },

  impactShake: {
    keyframes: [
      {
        frame: 0,
      },
    ],
    shakeIntensity: 12,
    shakeDuration: 15,
    shakeStartFrame: 30,
  },
};
