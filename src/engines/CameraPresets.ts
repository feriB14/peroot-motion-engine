import { CameraState } from "./CameraEngine";

export type CameraPreset = {
  name: string;
  from: CameraState;
  to: CameraState;
  durationFrames: number;
};

export const CAMERA_PRESETS: Record<string, CameraPreset> = {
  zoomIn: {
    name: "Zoom In",
    from: { zoom: 1 },
    to: { zoom: 1.8 },
    durationFrames: 60,
  },

  zoomOut: {
    name: "Zoom Out",
    from: { zoom: 1.8 },
    to: { zoom: 1 },
    durationFrames: 60,
  },

  panLeft: {
    name: "Pan Left",
    from: { x: 300 },
    to: { x: -300 },
    durationFrames: 90,
  },

  panRight: {
    name: "Pan Right",
    from: { x: -300 },
    to: { x: 300 },
    durationFrames: 90,
  },

  cinematicReveal: {
    name: "Cinematic Reveal",
    from: {
      x: 0,
      y: 150,
      zoom: 1.8,
      rotation: -3,
    },
    to: {
      x: 0,
      y: 0,
      zoom: 1,
      rotation: 0,
    },
    durationFrames: 90,
  },

  dramaticZoom: {
    name: "Dramatic Zoom",
    from: { zoom: 1 },
    to: { zoom: 2.5 },
    durationFrames: 45,
  },
};
