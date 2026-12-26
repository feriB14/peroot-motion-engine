import React from "react";

interface Props {
  frame: number;
  duration: number;
  width: number;
  height: number;
  transition?: string;
}

export const SceneCinematicOverlay: React.FC<Props> = ({
  frame,
  duration,
  width,
  height,
  transition = "fade",
}) => {
  const progress = Math.max(0, Math.min(1, frame / Math.max(1, duration)));
  const edge = Math.min(1, frame / 18, (duration - frame) / 18);
  const fade = Math.max(0, Math.min(1, edge));

  const type = transition.toLowerCase();
  const flash = /flash|impact/.test(type);
  const wipe = /wipe|slide/.test(type);

  return (
    <g pointerEvents="none">
      {flash && (
        <rect
          width={width}
          height={height}
          fill="#FFFFFF"
          opacity={Math.max(0, 0.35 * (1 - frame / 8))}
        />
      )}

      {wipe && (
        <rect
          x={0}
          y={0}
          width={width * (1 - progress)}
          height={height}
          fill="#101827"
          opacity={0.8}
        />
      )}

      <rect
        width={width}
        height={height}
        fill="#000000"
        opacity={0.12 * (1 - fade)}
      />

      <g
        stroke="#FFFFFF"
        strokeWidth="5"
        opacity="0.12"
        fill="none"
      >
        <path d={`M35 105 V35 H105`} />
        <path d={`M${width - 105} 35 H${width - 35} V105`} />
        <path d={`M35 ${height - 105} V${height - 35} H105`} />
        <path d={`M${width - 105} ${height - 35} H${width - 35} V${height - 105}`} />
      </g>
    </g>
  );
};
