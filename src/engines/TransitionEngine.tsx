import React from "react";
import {
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

import {
  TransitionProps,
} from "./TransitionTypes";

export const TransitionEngine: React.FC<TransitionProps> = ({
  type,
  phase = "in",
  direction = "left",
  durationFrames = 30,
  startFrame = 0,
  easing = Easing.out(Easing.cubic),
  children,
}) => {
  const frame = useCurrentFrame();

  const duration = Math.max(1, durationFrames);

  const rawProgress = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing,
    }
  );

  const progress =
    phase === "in"
      ? rawProgress
      : 1 - rawProgress;

  let opacity = 1;
  let transform = "";
  let clipPath = "none";
  let filter = "none";

  switch (type) {
    case "fade":
      opacity = progress;
      break;

    case "slide": {
      const distance = (1 - progress) * 100;

      const offset =
        direction === "left"
          ? `translateX(${-distance}%)`
          : direction === "right"
          ? `translateX(${distance}%)`
          : direction === "up"
          ? `translateY(${-distance}%)`
          : `translateY(${distance}%)`;

      transform = offset;
      break;
    }

    case "zoom": {
      const scale = interpolate(
        progress,
        [0, 1],
        [0.5, 1]
      );

      transform = `scale(${scale})`;
      opacity = progress;
      break;
    }

    case "wipe": {
      const hidden = (1 - progress) * 100;

      if (direction === "left") {
        clipPath = `inset(0 ${hidden}% 0 0)`;
      } else if (direction === "right") {
        clipPath = `inset(0 0 0 ${hidden}%)`;
      } else if (direction === "up") {
        clipPath = `inset(${hidden}% 0 0 0)`;
      } else {
        clipPath = `inset(0 0 ${hidden}% 0)`;
      }

      break;
    }

    case "rotate": {
      const angle = interpolate(
        progress,
        [0, 1],
        [direction === "left" ? -90 : 90, 0]
      );

      transform = `rotate(${angle}deg) scale(${progress})`;
      opacity = progress;
      break;
    }

    case "blur": {
      const blur = interpolate(
        progress,
        [0, 1],
        [20, 0]
      );

      filter = `blur(${blur}px)`;
      opacity = progress;
      break;
    }

    case "none":
    default:
      break;
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        opacity,
        transform,
        clipPath,
        filter,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};
