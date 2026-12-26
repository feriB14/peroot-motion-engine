import React from "react";

interface SceneAtmosphereProps {
  frame: number;
  width: number;
  height: number;
}

export const SceneAtmosphere: React.FC<SceneAtmosphereProps> = ({
  frame,
  width,
  height,
}) => {
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id="peroot-scene-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.025" />
          <stop offset="65%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
        </linearGradient>
      </defs>

      <rect
        width={width}
        height={height}
        fill="url(#peroot-scene-shade)"
      />

      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = ((i * 197 + frame * (0.35 + i * 0.04)) % width);
        const y = (i * 311 + Math.sin(frame / 35 + i) * 20) % height;
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={1.5 + (i % 3)}
            fill="#FFFFFF"
            opacity={0.08 + Math.sin(frame / 15 + i) * 0.035}
          />
        );
      })}
    </g>
  );
};
