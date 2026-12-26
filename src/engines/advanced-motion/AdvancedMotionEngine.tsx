import React from "react";
import {
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import {
  AdvancedMotionProps,
  MotionValues,
} from "./AdvancedMotionTypes";

import {
  calculateMotionProgress,
  interpolateMotionValues,
} from "./AdvancedMotionUtils";

const AdvancedMotionEngine: React.FC<AdvancedMotionProps> = ({
  from = {},
  to = {},
  startFrame = 0,
  durationFrames = 60,
  delayFrames = 0,
  easing = "easeOut",
  springConfig,
  repeat = false,
  children,
  style,
  className,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const start = startFrame + delayFrames;
  const localFrame = frame - start;

  let progress: number;

  if (easing === "spring") {
    const springProgress = spring({
      frame: Math.max(0, localFrame),
      fps,
      config: {
        damping: springConfig?.damping ?? 12,
        stiffness: springConfig?.stiffness ?? 120,
        mass: springConfig?.mass ?? 1,
      },
    });

    progress = repeat
      ? springProgress % 1
      : springProgress;
  } else {
    const animationFrame = repeat
      ? Math.max(0, localFrame) % Math.max(1, durationFrames)
      : frame;

    progress = calculateMotionProgress(
      animationFrame,
      repeat ? 0 : start,
      durationFrames,
      easing,
    );
  }

  const values: MotionValues = interpolateMotionValues(
    from,
    to,
    progress,
  );

  const transform = [
    `translate3d(${values.x ?? 0}px, ${values.y ?? 0}px, ${values.z ?? 0}px)`,
    `rotateX(${values.rotateX ?? 0}deg)`,
    `rotateY(${values.rotateY ?? 0}deg)`,
    `rotateZ(${values.rotateZ ?? 0}deg)`,
    `scale(${values.scale ?? 1})`,
  ].join(" ");

  return (
    <div
      className={className}
      style={{
        position: "relative",
        transform,
        opacity: values.opacity ?? 1,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const MotionStaggerItem: React.FC<
  AdvancedMotionProps & {index: number; staggerFrames?: number}
> = ({
  index,
  staggerFrames = 8,
  startFrame = 0,
  ...props
}) => {
  return (
    <AdvancedMotionEngine
      {...props}
      startFrame={startFrame + index * staggerFrames}
    />
  );
};

export default AdvancedMotionEngine;
