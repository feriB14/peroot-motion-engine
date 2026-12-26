import React from "react";
import {
  useCurrentFrame,
} from "remotion";

import {
  CameraMovementConfig,
} from "./CameraMovementTypes";

import {
  interpolateCameraKeyframes,
} from "./CameraMovementUtils";

type CameraMovementEngineProps =
  CameraMovementConfig & {
    width?: number;
    height?: number;
    children: React.ReactNode;
  };

export const CameraMovementEngine: React.FC<
  CameraMovementEngineProps
> = ({
  keyframes,
  shakeIntensity = 0,
  shakeDuration = 0,
  shakeStartFrame = 0,
  width = 1280,
  height = 720,
  children,
}) => {
  const frame = useCurrentFrame();

  const camera = interpolateCameraKeyframes(
    keyframes,
    frame
  );

  const shakeFrame = frame - shakeStartFrame;

  const shakeActive =
    shakeFrame >= 0 &&
    shakeFrame < shakeDuration;

  const shakeFade = shakeActive
    ? 1 - shakeFrame / Math.max(1, shakeDuration)
    : 0;

  const shakeX = shakeActive
    ? Math.sin(shakeFrame * 2.4) *
      shakeIntensity *
      shakeFade
    : 0;

  const shakeY = shakeActive
    ? Math.cos(shakeFrame * 3.1) *
      shakeIntensity *
      shakeFade
    : 0;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        display: "block",
        overflow: "hidden",
      }}
    >
      <g
        transform={`
          translate(${width / 2} ${height / 2})
          scale(${camera.zoom})
          rotate(${camera.rotation})
          translate(${
            -width / 2 - camera.x + shakeX
          } ${
            -height / 2 - camera.y + shakeY
          })
        `}
      >
        {children}
      </g>
    </svg>
  );
};
