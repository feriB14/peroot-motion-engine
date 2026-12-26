import {LightConfig} from "./LightingTypes";

export const LIGHTING_PRESETS: Record<string, LightConfig> = {
  ambientBlue: {
    id: "ambient-blue",
    type: "ambient",
    color: "#087cff",
    intensity: 0.2,
    opacity: 0.3,
  },

  cinematicSpotlight: {
    id: "cinematic-spotlight",
    type: "spotlight",
    x: 640,
    y: 100,
    width: 500,
    height: 550,
    color: "#ffe2ad",
    intensity: 0.65,
    opacity: 0.6,
    angle: 0,
    blur: 35,
  },

  neonPoint: {
    id: "neon-point",
    type: "point",
    x: 640,
    y: 360,
    width: 500,
    height: 500,
    color: "#00c8ff",
    intensity: 0.8,
    opacity: 0.5,
    blur: 30,
    pulse: true,
    pulseSpeed: 0.08,
  },

  goldenBeam: {
    id: "golden-beam",
    type: "beam",
    x: 640,
    y: 0,
    width: 300,
    height: 720,
    color: "#ffc66d",
    intensity: 0.5,
    opacity: 0.35,
    angle: 15,
    blur: 25,
  },

  mysteryRadial: {
    id: "mystery-radial",
    type: "radial",
    x: 640,
    y: 360,
    width: 600,
    height: 600,
    color: "#6c4aff",
    intensity: 0.6,
    opacity: 0.4,
    blur: 40,
  },
};
