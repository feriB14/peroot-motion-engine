import React from "react";
import {useCurrentFrame, useVideoConfig} from "remotion";

import {ParticleConfig} from "./ParticleTypes";
import {getParticleState} from "./ParticleUtils";

type Props = {
  config: ParticleConfig;
};

export const ParticleEngine: React.FC<Props> = ({config}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const count = Math.max(
    0,
    Math.min(500, Math.floor(config.count || 0)),
  );

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {Array.from({length: count}, (_, index) => {
        const particle = getParticleState(
          index,
          frame,
          width,
          height,
          config,
        );

        const secondary = index % 3 === 0;

        const color = secondary
          ? config.secondaryColor || config.color || "#ffffff"
          : config.color || "#ffffff";

        if (config.type === "rain") {
          return (
            <line
              key={index}
              x1={particle.x}
              y1={particle.y}
              x2={particle.x - 3}
              y2={particle.y + particle.size * 8}
              stroke={color}
              strokeWidth={particle.size}
              opacity={particle.opacity}
            />
          );
        }

        if (config.type === "stars") {
          const twinkle = 0.5 + Math.abs(
            Math.sin(frame * 0.06 + index),
          ) * 0.5;

          return (
            <circle
              key={index}
              cx={particle.x}
              cy={particle.y}
              r={particle.size}
              fill={color}
              opacity={particle.opacity * twinkle}
            />
          );
        }

        return (
          <circle
            key={index}
            cx={particle.x}
            cy={particle.y}
            r={particle.size}
            fill={color}
            opacity={particle.opacity}
          />
        );
      })}
    </svg>
  );
};
