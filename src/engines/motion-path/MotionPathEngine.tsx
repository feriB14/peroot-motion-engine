import React from "react";
import {
  interpolate,
  useCurrentFrame,
} from "remotion";

import {
  MotionPathProps,
  MotionPathGuideProps,
} from "./MotionPathTypes";

import {
  getMotionPathPoint,
  getMotionPathAngle,
  easePathProgress,
  createMotionPathString,
} from "./MotionPathUtils";

export const MotionPathEngine: React.FC<MotionPathProps> = ({
  type,
  points,
  startFrame = 0,
  durationFrames,
  easing = "linear",
  rotateToPath = false,
  offsetX = 0,
  offsetY = 0,
  repeat = 1,
  reverse = false,
  fromScale = 1,
  toScale = 1,
  fromOpacity = 1,
  toOpacity = 1,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const safeDuration = Math.max(1, durationFrames);
  const totalCycles = repeat === 0
    ? Infinity
    : Math.max(1, repeat);

  const rawCycle = Math.max(0, localFrame / safeDuration);
  const cycleIndex = Math.floor(rawCycle);
  const cycleProgress = rawCycle - cycleIndex;

  let progress = 0;

  if (localFrame >= safeDuration * totalCycles) {
    progress = reverse && totalCycles % 2 === 0 ? 0 : 1;
  } else if (localFrame >= 0) {
    progress = cycleProgress;

    if (reverse && cycleIndex % 2 === 1) {
      progress = 1 - progress;
    }
  }

  const easedProgress = easePathProgress(
    progress,
    easing
  );

  const position = getMotionPathPoint(
    type,
    points,
    easedProgress
  );

  const angle = getMotionPathAngle(
    type,
    points,
    easedProgress
  );

  const scale = interpolate(
    easedProgress,
    [0, 1],
    [fromScale, toScale]
  );

  const opacity = interpolate(
    easedProgress,
    [0, 1],
    [fromOpacity, toOpacity]
  );

  const transform = [
    `translate3d(${position.x + offsetX}px, ${position.y + offsetY}px, 0)`,
    rotateToPath ? `rotate(${angle}deg)` : "",
    `scale(${scale})`,
  ].filter(Boolean).join(" ");

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        opacity,
        transform,
        transformOrigin: "center center",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const MotionPathGuide: React.FC<MotionPathGuideProps> = ({
  type,
  points,
  color = "#00D9FF",
  strokeWidth = 3,
  opacity = 0.7,
}) => {
  const path = createMotionPathString(type, points);

  if (!path) {
    return null;
  }

  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 1280 720"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "visible",
        pointerEvents: "none",
      }}
    >
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray="10 8"
        opacity={opacity}
      />
    </svg>
  );
};
