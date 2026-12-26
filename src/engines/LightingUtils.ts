import {LightConfig} from "./LightingTypes";

export const getLightOpacity = (
  light: LightConfig,
  frame: number,
): number => {
  const start = light.startFrame || 0;

  if (frame < start) return 0;

  if (
    light.durationFrames !== undefined &&
    frame >= start + light.durationFrames
  ) {
    return 0;
  }

  const base = light.opacity ?? 1;
  const intensity = light.intensity ?? 1;

  return Math.max(0, Math.min(1, base * intensity));
};

export const getLightPulse = (
  light: LightConfig,
  frame: number,
): number => {
  if (!light.pulse) return 1;

  const speed = light.pulseSpeed || 0.05;

  return 0.75 + Math.sin(frame * speed) * 0.25;
};

export const getLightGradient = (
  light: LightConfig,
): string => {
  const color = light.color || "#ffffff";

  return `radial-gradient(ellipse, ${color} 0%, transparent 70%)`;
};
