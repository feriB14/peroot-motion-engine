import {ParticleConfig} from "./ParticleTypes";

export const PARTICLE_PRESETS: Record<string, ParticleConfig> = {
  dust: {
    type: "dust",
    count: 45,
    color: "#d9c7a0",
    speed: 0.6,
    size: 2,
    opacity: 0.45,
    spread: 1,
    wind: 0.3,
  },

  snow: {
    type: "snow",
    count: 70,
    color: "#ffffff",
    speed: 1.2,
    size: 3,
    opacity: 0.8,
    spread: 1,
    wind: 0.4,
  },

  rain: {
    type: "rain",
    count: 140,
    color: "#8abfff",
    speed: 12,
    size: 1.5,
    opacity: 0.55,
    direction: 12,
    spread: 1,
    wind: 1,
  },

  stars: {
    type: "stars",
    count: 100,
    color: "#ffffff",
    speed: 0.2,
    size: 2,
    opacity: 0.9,
    spread: 1,
  },

  fire: {
    type: "fire",
    count: 65,
    color: "#ffb52e",
    secondaryColor: "#ff3d16",
    speed: 2,
    size: 4,
    opacity: 0.8,
    spread: 1,
  },

  energy: {
    type: "energy",
    count: 55,
    color: "#00d9ff",
    secondaryColor: "#7a5cff",
    speed: 2.5,
    size: 3,
    opacity: 0.85,
    spread: 1,
  },
};
