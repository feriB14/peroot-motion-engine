import React from "react";

interface CinematicFXProps {
  frame: number;
  fps?: number;
  width?: number;
  height?: number;
}

export const CinematicFX: React.FC<CinematicFXProps> = ({
  frame,
  fps = 30,
  width = 1080,
  height = 1920,
}) => {
  const t = frame / Math.max(1, fps);
  const pulse = 0.5 + Math.sin(t * 0.7) * 0.12;
  const lightX = ((frame * 1.8) % (width + 500)) - 250;

  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id="peroot-vignette">
          <stop offset="48%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#020611" stopOpacity="0.72" />
        </radialGradient>

        <linearGradient
          id="peroot-light-sweep"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0" />
          <stop offset="48%" stopColor="#7dd3fc" stopOpacity="0.16" />
          <stop offset="52%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0" />
        </linearGradient>

        <filter id="peroot-soft-glow">
          <feGaussianBlur stdDeviation="28" />
        </filter>
      </defs>

      {/* Cinematic vignette */}
      <rect
        width={width}
        height={height}
        fill="url(#peroot-vignette)"
      />

      {/* Moving atmospheric light */}
      <g opacity={pulse}>
        <ellipse
          cx={lightX}
          cy={height * 0.28}
          rx={210}
          ry={height * 0.42}
          fill="#38bdf8"
          opacity="0.12"
          filter="url(#peroot-soft-glow)"
        />
      </g>

      {/* Subtle moving light streak */}
      <g
        transform={`translate(${lightX} 0) rotate(-12 ${width / 2} ${height / 2})`}
        opacity="0.34"
      >
        <rect
          x="0"
          y="0"
          width="180"
          height={height * 1.5}
          fill="url(#peroot-light-sweep)"
        />
      </g>

      {/* Film grain texture */}
      {Array.from({ length: 34 }, (_, i) => {
        const x = (i * 197 + frame * (i % 3 + 1)) % width;
        const y = (i * 311 + frame * (i % 4 + 1)) % height;
        const opacity = 0.025 + ((i % 5) * 0.008);

        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 4 === 0 ? 2 : 1}
            fill="#ffffff"
            opacity={opacity}
          />
        );
      })}

      {/* Cinematic frame edges */}
      <rect
        x="0"
        y="0"
        width={width}
        height={height}
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.035"
        strokeWidth="3"
      />
    </g>
  );
};
