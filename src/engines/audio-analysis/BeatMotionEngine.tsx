import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { getBeatEnvelope } from "./BeatReactiveUtils";

export type BeatMotionPreset =
  | "pulse"
  | "bounce"
  | "swing"
  | "cinematic";

export type BeatMotionConfig = {
  enabled?: boolean;
  preset?: BeatMotionPreset;
  intensity?: number;
  decay?: number;
  scaleAmount?: number;
  rotationAmount?: number;
  verticalAmount?: number;
  opacityAmount?: number;
};

type Props = {
  config: BeatMotionConfig;
  beatFrames?: number[];
  bpm?: number;
  fps: number;
  children: React.ReactNode;
};

export const BeatMotionEngine: React.FC<Props> = ({
  config,
  beatFrames = [],
  bpm,
  fps,
  children,
}) => {
  const frame = useCurrentFrame();

  if (config.enabled !== true) {
    return <>{children}</>;
  }

  const envelope = getBeatEnvelope(frame, beatFrames, fps, bpm);

  const intensity = Math.max(
    0,
    Math.min(1, config.intensity ?? 0.6)
  );

  const decay = Math.max(
    0.1,
    Math.min(4, config.decay ?? 1)
  );

  const strength = Math.pow(
    envelope.intensity,
    decay
  ) * intensity;

  const preset = config.preset ?? "pulse";

  const scaleAmount = config.scaleAmount ??
    (preset === "cinematic" ? 0.035 : 0.08);

  const rotationAmount = config.rotationAmount ??
    (preset === "swing" ? 3 : 0);

  const verticalAmount = config.verticalAmount ??
    (preset === "bounce" ? 24 : 0);

  const opacityAmount = config.opacityAmount ?? 0;

  const scale = 1 + strength * scaleAmount;

  const rotation =
    Math.sin(frame * 0.08) *
    strength *
    rotationAmount;

  const translateY =
    -strength * verticalAmount;

  const opacity = Math.max(
    0,
    Math.min(1, 1 - strength * opacityAmount)
  );

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${translateY}px) scale(${scale}) rotate(${rotation}deg)`,
          transformOrigin: "center center",
          opacity,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};
