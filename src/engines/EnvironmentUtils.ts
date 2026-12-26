import {EnvironmentConfig} from "./EnvironmentTypes";

export const DEFAULT_ENVIRONMENT: EnvironmentConfig = {
  backgroundColor: "#080d18",
  gradientFrom: "#101b2d",
  gradientTo: "#03060d",
  gradientAngle: 135,
  imageOpacity: 1,
  grid: false,
  gridColor: "#16baff",
  gridOpacity: 0.2,
  gridSize: 50,
  particles: false,
  particleCount: 30,
  particleColor: "#ffffff",
  particleSpeed: 0.5,
  particleOpacity: 0.7,
  vignette: false,
  vignetteOpacity: 0.6,
  glow: false,
  glowColor: "#087cff",
  glowOpacity: 0.2,
};

export const normalizeEnvironmentConfig = (
  config: EnvironmentConfig = {},
): EnvironmentConfig => ({
  ...DEFAULT_ENVIRONMENT,
  ...config,
});

export const getParticlePosition = (
  index: number,
  frame: number,
  width: number,
  height: number,
  speed: number,
) => {
  const seedX = Math.sin(index * 127.1) * 43758.5453;
  const seedY = Math.sin(index * 269.5) * 23421.631;

  const x = (seedX - Math.floor(seedX)) * width;
  const initialY = (seedY - Math.floor(seedY)) * height;

  return {
    x,
    y: (initialY - frame * speed + height * 10) % height,
    radius: 0.7 + (index % 4) * 0.45,
    opacity: 0.35 + (index % 5) * 0.13,
  };
};
