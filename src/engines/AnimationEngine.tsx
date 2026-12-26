import React from "react";
import {
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

import {
  AnimationConfig,
} from "./AnimationTypes";

type AnimationEngineProps = AnimationConfig & {
  children: React.ReactNode;
};

export const AnimationEngine: React.FC<
  AnimationEngineProps
> = ({
  type,
  durationFrames = 30,
  startFrame = 0,
  delayFrames = 0,
  intensity = 100,
  repeat = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame =
    frame - startFrame - delayFrames;

  const duration = Math.max(
    1,
    durationFrames
  );

  const progress = interpolate(
    localFrame,
    [0, duration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const cycle = repeat
    ? ((Math.max(0, localFrame) % duration) / duration) * Math.PI * 2
    : progress * Math.PI * 2;

  let x = 0;
  let y = 0;
  let scale = 1;
  let rotation = 0;
  let opacity = 1;

  switch (type) {
    case "fadeIn":
      opacity = progress;
      break;

    case "fadeOut":
      opacity = 1 - progress;
      break;

    case "slideLeft":
      x = (1 - progress) * intensity;
      break;

    case "slideRight":
      x = -(1 - progress) * intensity;
      break;

    case "slideUp":
      y = (1 - progress) * intensity;
      break;

    case "slideDown":
      y = -(1 - progress) * intensity;
      break;

    case "zoomIn":
      scale = interpolate(progress, [0, 1], [0.2, 1]);
      opacity = progress;
      break;

    case "zoomOut":
      scale = interpolate(progress, [0, 1], [1.5, 1]);
      opacity = progress;
      break;

    case "bounce": {
      const bounceProgress = spring({
        frame: Math.max(0, localFrame),
        fps,
        config: {
          damping: 8,
          stiffness: 150,
          mass: 0.8,
        },
      });

      scale = interpolate(
        bounceProgress,
        [0, 1],
        [0.3, 1]
      );

      y = (1 - bounceProgress) * intensity;
      opacity = bounceProgress;
      break;
    }

    case "float":
      y = Math.sin(cycle) * intensity;
      break;

    case "shake":
      x =
        Math.sin(Math.max(0, localFrame) * 2) *
        intensity *
        (1 - progress);
      break;

    case "pulse":
      scale = 1 +
        Math.sin(cycle) * intensity;
      break;

    case "rotate":
      rotation = progress * intensity;
      break;

    case "none":
    default:
      break;
  }

  return (
    <div
      style={{
        position: "relative",
        transform: `
          translate(${x}px, ${y}px)
          scale(${scale})
          rotate(${rotation}deg)
        `,
        opacity,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};
