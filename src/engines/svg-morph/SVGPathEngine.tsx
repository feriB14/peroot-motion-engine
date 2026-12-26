import React from "react";
import {
  interpolate,
  useCurrentFrame,
} from "remotion";

import {
  SVGPathEngineProps,
  SVGPathDrawProps,
} from "./SVGPathTypes";

import {
  interpolateSVGPath,
  getPathProgress,
} from "./SVGPathUtils";

import {
  getMotionCurve,
} from "../advanced-motion/MotionCurves";

export const SVGPathEngine: React.FC<SVGPathEngineProps> = ({
  fromPath,
  toPath,
  startFrame = 0,
  durationFrames,
  easing = "easeInOut",
  stroke = "#00D9FF",
  strokeWidth = 4,
  fill = "none",
  opacity = 1,
  draw = false,
  morph = true,
  loop = false,
  reverse = false,
  width = 1280,
  height = 720,
  viewBox = "0 0 1280 720",
  style,
}) => {
  const frame = useCurrentFrame();

  const duration = Math.max(1, durationFrames);
  const localFrame = frame - startFrame;

  let rawProgress = getPathProgress(
    frame,
    startFrame,
    duration
  );

  if (loop && localFrame > 0) {
    rawProgress = (localFrame % duration) / duration;
  }

  if (reverse && loop) {
    const cycle = Math.floor(
      Math.max(0, localFrame) / duration
    );

    if (cycle % 2 === 1) {
      rawProgress = 1 - rawProgress;
    }
  } else if (reverse && !loop) {
    rawProgress = 1 - rawProgress;
  }

  const easedProgress = getMotionCurve(easing)(
    Math.max(0, Math.min(1, rawProgress))
  );

  let currentPath = fromPath;

  if (morph && toPath) {
    currentPath = interpolateSVGPath(
      fromPath,
      toPath,
      easedProgress
    ).path;
  }

  const drawOffset = draw
    ? interpolate(
        easedProgress,
        [0, 1],
        [1, 0]
      )
    : 0;

  return (
    <svg
      width={width}
      height={height}
      viewBox={viewBox}
      style={{
        overflow: "visible",
        ...style,
      }}
    >
      <path
        d={currentPath}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={opacity}
        pathLength={1}
        strokeDasharray={draw ? 1 : undefined}
        strokeDashoffset={draw ? drawOffset : undefined}
      />
    </svg>
  );
};

export const SVGPathDraw: React.FC<SVGPathDrawProps> = ({
  path,
  progress,
  stroke = "#00D9FF",
  strokeWidth = 4,
  fill = "none",
  opacity = 1,
}) => {
  const safeProgress = Math.max(
    0,
    Math.min(1, progress)
  );

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1280 720"
    >
      <path
        d={path}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={opacity}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - safeProgress}
      />
    </svg>
  );
};
