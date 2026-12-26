import {ParticleConfig} from "./ParticleTypes";

const seededRandom = (seed: number): number => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

export const getParticleState = (
  index: number,
  frame: number,
  width: number,
  height: number,
  config: ParticleConfig,
) => {
  const seed = (config.seed || 1) + index * 17;

  const randomX = seededRandom(seed);
  const randomY = seededRandom(seed + 1);
  const randomSize = seededRandom(seed + 2);
  const randomSpeed = seededRandom(seed + 3);
  const randomOpacity = seededRandom(seed + 4);

  const count = Math.max(1, config.count || 1);
  const speed = (config.speed || 1) * (0.6 + randomSpeed * 0.8);
  const size = (config.size || 2) * (0.5 + randomSize);
  const spread = config.spread ?? 1;

  const baseX = randomX * width;
  const baseY = randomY * height;

  const direction = (config.direction || 0) * Math.PI / 180;
  const wind = config.wind || 0;

  let x = baseX + Math.sin(frame * 0.025 + index) * 12 * spread;
  let y = baseY;

  const travel = frame * speed;

  switch (config.type) {
    case "rain":
      x += Math.sin(direction) * travel + frame * wind;
      y += Math.cos(direction) * travel;
      break;

    case "fire":
      x += Math.sin(frame * 0.08 + index) * 12;
      y -= travel;
      break;

    case "energy":
      x += Math.sin(frame * 0.05 + index * 2) * travel;
      y += Math.cos(frame * 0.05 + index * 2) * travel;
      break;

    case "snow":
      x += Math.sin(frame * 0.025 + index) * 30 + frame * wind;
      y += travel;
      break;

    case "dust":
      x += frame * wind;
      y -= travel * 0.25;
      break;

    case "stars":
      x += Math.sin(frame * 0.01 + index) * speed;
      y += Math.cos(frame * 0.01 + index) * speed;
      break;
  }

  if (config.loop !== false) {
    x = ((x % width) + width) % width;
    y = ((y % height) + height) % height;
  }

  const opacity = (config.opacity ?? 0.7) *
    (0.5 + randomOpacity * 0.5);

  return {
    x,
    y,
    size,
    opacity,
    count,
  };
};
