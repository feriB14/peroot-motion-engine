import {EnvironmentConfig} from "./EnvironmentTypes";

export const ENVIRONMENT_PRESETS: Record<string, EnvironmentConfig> = {
  darkDocumentary: {
    backgroundColor: "#080d18",
    gradientFrom: "#101b2d",
    gradientTo: "#03060d",
    gradientAngle: 135,
    vignette: true,
    vignetteOpacity: 0.65,
  },

  futuristic: {
    backgroundColor: "#050816",
    gradientFrom: "#101c3a",
    gradientTo: "#03050d",
    gradientAngle: 135,
    grid: true,
    gridColor: "#16baff",
    gridOpacity: 0.18,
    gridSize: 50,
    particles: true,
    particleCount: 35,
    particleColor: "#54dfff",
    particleSpeed: 0.7,
    particleOpacity: 0.7,
    glow: true,
    glowColor: "#087cff",
    glowOpacity: 0.18,
    vignette: true,
    vignetteOpacity: 0.55,
  },

  nightSky: {
    backgroundColor: "#020617",
    gradientFrom: "#101d42",
    gradientTo: "#02030b",
    gradientAngle: 180,
    particles: true,
    particleCount: 100,
    particleColor: "#ffffff",
    particleSpeed: 0.25,
    particleOpacity: 0.9,
    vignette: true,
    vignetteOpacity: 0.45,
  },

  cinematic: {
    backgroundColor: "#080808",
    gradientFrom: "#292929",
    gradientTo: "#050505",
    gradientAngle: 180,
    glow: true,
    glowColor: "#ffb45c",
    glowOpacity: 0.12,
    vignette: true,
    vignetteOpacity: 0.75,
  },
};
