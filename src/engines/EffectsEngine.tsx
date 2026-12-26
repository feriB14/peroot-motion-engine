import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";

import {EffectConfig} from "./EffectsTypes";
import {
  buildFilterString,
  getActiveEffects,
} from "./EffectsUtils";

type Props = {
  effects?: EffectConfig[];
  children?: React.ReactNode;
};

export const EffectsEngine: React.FC<Props> = ({
  effects = [],
  children,
}) => {
  const frame = useCurrentFrame();

  const activeEffects = getActiveEffects(effects, frame);

  const filters = buildFilterString(activeEffects);

  const shadows = activeEffects
    .filter((effect) => effect.type === "shadow")
    .map((effect) => {
      return `${effect.x || 0}px ${effect.y || 0}px ${
        effect.blur || 0
      }px ${effect.color || "#000000"}`;
    });

  const glows = activeEffects
    .filter((effect) => effect.type === "glow")
    .map((effect) => {
      const blur = (effect.blur ?? 15) * (effect.intensity ?? 1);

      return `0 0 ${blur}px ${effect.color || "#00c8ff"}`;
    });

  const flash = activeEffects.find(
    (effect) => effect.type === "flash",
  );

  const flashOpacity = flash
    ? interpolate(
        frame - (flash.startFrame || 0),
        [0, Math.max(1, (flash.durationFrames || 8) / 2), flash.durationFrames || 8],
        [flash.intensity ?? 1, 0.7, 0],
        {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
      )
    : 0;

  const overlay = activeEffects.find(
    (effect) => effect.type === "overlay",
  );

  const shadowStyle = [...shadows, ...glows].join(", ");

  return (
    <AbsoluteFill style={{overflow: "visible"}}>
      <AbsoluteFill
        style={{
          filter: filters || undefined,
          boxShadow: shadowStyle || undefined,
        }}
      >
        {children}
      </AbsoluteFill>

      {overlay && (
        <AbsoluteFill
          style={{
            backgroundColor: overlay.color || "#ffffff",
            opacity: overlay.intensity ?? 0.2,
            pointerEvents: "none",
          }}
        />
      )}

      {flash && (
        <AbsoluteFill
          style={{
            backgroundColor: flash.color || "#ffffff",
            opacity: flashOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
