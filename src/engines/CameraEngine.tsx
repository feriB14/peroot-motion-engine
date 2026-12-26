import React from "react";
import {
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

export type CameraState = {
  x?: number;
  y?: number;
  zoom?: number;
  rotation?: number;
};

type CameraProps = {
  from?: CameraState;
  to?: CameraState;
  startFrame?: number;
  durationFrames?: number;
  easing?: (value: number) => number;
  width?: number;
  height?: number;
  children: React.ReactNode;
};

export const CameraEngine: React.FC<CameraProps> = ({
  from = {},
  to = {},
  startFrame = 0,
  durationFrames = 60,
  easing = Easing.inOut(Easing.cubic),
  width = 1280,
  height = 720,
  children,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing,
    }
  );

  const animate = (
    key: keyof CameraState,
    fallback: number
  ) => {
    return interpolate(
      progress,
      [0, 1],
      [
        from[key] ?? fallback,
        to[key] ?? fallback,
      ]
    );
  };

  const x = animate("x", 0);
  const y = animate("y", 0);
  const zoom = animate("zoom", 1);
  const rotation = animate("rotation", 0);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        overflow: "hidden",
        display: "block",
      }}
    >
      <g
        transform={`
          translate(${width / 2} ${height / 2})
          scale(${zoom})
          rotate(${rotation})
          translate(${-width / 2 - x} ${-height / 2 - y})
        `}
      >
        {children}
      </g>
    </svg>
  );
};
