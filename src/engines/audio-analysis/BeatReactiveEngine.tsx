import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { getBeatEnvelope } from "./BeatReactiveUtils";

export type BeatVisualMode =
  | "flash"
  | "pulse"
  | "glow"
  | "vignette";

export type BeatVisualConfig = {
  enabled?: boolean;
  mode?: BeatVisualMode;
  color?: string;
  secondaryColor?: string;
  intensity?: number;
  decay?: number;
  startFrame?: number;
  endFrame?: number;
};

type Props = {
  config: BeatVisualConfig;
  beatFrames?: number[];
  bpm?: number;
  fps: number;
};

export const BeatReactiveEngine: React.FC<Props> = ({
  config,
  beatFrames = [],
  bpm,
  fps,
}) => {
  const frame = useCurrentFrame();

  if (config.enabled !== true) return null;

  if (
    frame < (config.startFrame ?? 0) ||
    frame > (config.endFrame ?? Infinity)
  ) {
    return null;
  }

  const envelope = getBeatEnvelope(frame, beatFrames, fps, bpm);
  const intensity = Math.max(
    0,
    Math.min(1, config.intensity ?? 0.65)
  );
  const decay = Math.max(
    0.1,
    Math.min(4, config.decay ?? 1)
  );

  const strength = Math.pow(
    envelope.intensity,
    decay
  ) * intensity;

  if (strength <= 0.001) return null;

  const color = config.color ?? "#00E5FF";
  const secondary = config.secondaryColor ?? "#2979FF";

  let background = "transparent";

  if (config.mode === "flash") {
    background = `rgba(255,255,255,${strength * 0.8})`;
  } else if (config.mode === "pulse") {
    background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
  } else if (config.mode === "glow") {
    background = `radial-gradient(ellipse at center, ${color} 0%, ${secondary} 30%, transparent 75%)`;
  } else if (config.mode === "vignette") {
    background = `radial-gradient(circle, transparent 35%, ${color} 100%)`;
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        background,
        opacity: strength,
        mixBlendMode:
          config.mode === "flash" ? "screen" : "lighten",
      }}
    />
  );
};
