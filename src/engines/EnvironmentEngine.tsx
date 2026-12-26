import React from "react";
import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import {EnvironmentConfig} from "./EnvironmentTypes";
import {
  getParticlePosition,
  normalizeEnvironmentConfig,
} from "./EnvironmentUtils";

type Props = {
  config?: EnvironmentConfig;
  children?: React.ReactNode;
};

export const EnvironmentEngine: React.FC<Props> = ({
  config,
  children,
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const env = normalizeEnvironmentConfig(config);

  const gradient = `linear-gradient(${env.gradientAngle}deg, ${env.gradientFrom}, ${env.gradientTo})`;

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        backgroundColor: env.backgroundColor,
        backgroundImage: gradient,
      }}
    >
      {env.backgroundImage && (
        <AbsoluteFill>
          <Img
            src={env.backgroundImage}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: env.imageOpacity,
            }}
          />
        </AbsoluteFill>
      )}

      {env.glow && (
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse at 50% 45%, ${env.glowColor} 0%, transparent 70%)`,
            opacity: env.glowOpacity,
          }}
        />
      )}

      {env.grid && (
        <AbsoluteFill>
          <svg width={width} height={height}>
            <defs>
              <pattern
                id="environment-grid"
                width={env.gridSize}
                height={env.gridSize}
                patternUnits="userSpaceOnUse"
              >
                <path
                  d={`M ${env.gridSize} 0 L 0 0 0 ${env.gridSize}`}
                  fill="none"
                  stroke={env.gridColor}
                  strokeWidth="1"
                />
              </pattern>
            </defs>

            <rect
              width="100%"
              height="100%"
              fill="url(#environment-grid)"
              opacity={env.gridOpacity}
            />
          </svg>
        </AbsoluteFill>
      )}

      {env.particles && (
        <AbsoluteFill>
          <svg width={width} height={height}>
            {Array.from(
              {length: Math.max(0, env.particleCount || 0)},
              (_, index) => {
                const particle = getParticlePosition(
                  index,
                  frame,
                  width,
                  height,
                  env.particleSpeed || 0,
                );

                return (
                  <circle
                    key={index}
                    cx={particle.x}
                    cy={particle.y}
                    r={particle.radius}
                    fill={env.particleColor}
                    opacity={particle.opacity * (env.particleOpacity || 0)}
                  />
                );
              },
            )}
          </svg>
        </AbsoluteFill>
      )}

      <AbsoluteFill>
        {children}
      </AbsoluteFill>

      {env.vignette && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.95) 100%)",
            opacity: env.vignetteOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </AbsoluteFill>
  );
};
