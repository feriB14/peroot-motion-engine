import React from "react";
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from "remotion";

import {LightConfig} from "./LightingTypes";
import {
  getLightOpacity,
  getLightPulse,
} from "./LightingUtils";

type Props = {
  lights?: LightConfig[];
  children?: React.ReactNode;
};

export const LightingEngine: React.FC<Props> = ({
  lights = [],
  children,
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  return (
    <AbsoluteFill>
      {children}

      {lights.map((light) => {
        const opacity =
          getLightOpacity(light, frame) *
          getLightPulse(light, frame);

        const color = light.color || "#ffffff";
        const x = light.x ?? width / 2;
        const y = light.y ?? height / 2;
        const lightWidth = light.width || 400;
        const lightHeight = light.height || 400;
        const blur = light.blur || 0;

        const commonStyle: React.CSSProperties = {
          position: "absolute",
          left: x - lightWidth / 2,
          top: y - lightHeight / 2,
          width: lightWidth,
          height: lightHeight,
          opacity,
          filter: blur ? `blur(${blur}px)` : undefined,
          pointerEvents: "none",
        };

        if (light.type === "ambient") {
          return (
            <AbsoluteFill
              key={light.id}
              style={{
                backgroundColor: color,
                opacity,
                pointerEvents: "none",
              }}
            />
          );
        }

        if (light.type === "beam") {
          return (
            <div
              key={light.id}
              style={{
                ...commonStyle,
                background: `linear-gradient(180deg, ${color}, transparent)`,
                transform: `rotate(${light.angle || 0}deg)`,
                transformOrigin: "center top",
              }}
            />
          );
        }

        if (light.type === "spotlight") {
          return (
            <div
              key={light.id}
              style={{
                ...commonStyle,
                background: `radial-gradient(ellipse, ${color} 0%, transparent 70%)`,
                transform: `rotate(${light.angle || 0}deg)`,
              }}
            />
          );
        }

        if (light.type === "point") {
          return (
            <div
              key={light.id}
              style={{
                ...commonStyle,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
              }}
            />
          );
        }

        return (
          <div
            key={light.id}
            style={{
              ...commonStyle,
              borderRadius: "50%",
              background: `radial-gradient(ellipse, ${color} 0%, transparent 70%)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
