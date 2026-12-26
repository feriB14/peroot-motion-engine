import React from "react";
import {
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

export type MotionState = {
  x?: number;
  y?: number;
  scale?: number;
  rotation?: number;
  opacity?: number;
};

type MotionProps = {
  from?: MotionState;
  to?: MotionState;
  startFrame?: number;
  durationFrames?: number;
  easing?: (value: number) => number;
  children: React.ReactNode;
};

export const MotionGroup: React.FC<MotionProps> = ({
  from = {},
  to = {},
  startFrame = 0,
  durationFrames = 30,
  easing = Easing.out(Easing.cubic),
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

  const animate = (key: keyof MotionState, fallback: number) => {
    return interpolate(
      progress,
      [0, 1],
      [from[key] ?? fallback, to[key] ?? fallback]
    );
  };

  const x = animate("x", 0);
  const y = animate("y", 0);
  const scale = animate("scale", 1);
  const rotation = animate("rotation", 0);
  const opacity = animate("opacity", 1);

  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}
      opacity={opacity}
    >
      {children}
    </g>
  );
};
