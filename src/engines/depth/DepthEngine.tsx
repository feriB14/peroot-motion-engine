import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {
  DepthObjectConfig,
  DepthSceneConfig,
} from "./DepthTypes";
import {
  createDepthTransformString,
  getDepthTransform,
} from "./DepthUtils";

type DepthEngineProps = {
  config?: DepthSceneConfig;
  children: React.ReactNode;
};

type DepthObjectProps = DepthObjectConfig;

export const DepthEngine: React.FC<DepthEngineProps> = ({
  config = {},
  children,
}) => {
  const cameraTransform = [
    `translate3d(${config.cameraX ?? 0}px, ${config.cameraY ?? 0}px, ${config.cameraZ ?? 0}px)`,
    `rotateX(${config.cameraRotateX ?? 0}deg)`,
    `rotateY(${config.cameraRotateY ?? 0}deg)`,
    `rotateZ(${config.cameraRotateZ ?? 0}deg)`,
  ].join(" ");

  return (
    <AbsoluteFill
      style={{
        background: config.background ?? "transparent",
        perspective: config.perspective ?? 1000,
        perspectiveOrigin: config.perspectiveOrigin ?? "50% 50%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: cameraTransform,
          transformStyle: config.preserve3d === false
            ? "flat"
            : "preserve-3d",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

export const DepthObject: React.FC<DepthObjectProps> = ({
  animation,
  transform,
  depth,
  width,
  height,
  style,
  children,
}) => {
  const frame = useCurrentFrame();

  const currentTransform = getDepthTransform(
    frame,
    animation,
    {
      ...transform,
      z: transform?.z ?? depth ?? 0,
    },
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width,
        height,
        opacity: currentTransform.opacity,
        transform: createDepthTransformString(currentTransform),
        transformStyle: "preserve-3d",
        backfaceVisibility: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default DepthEngine;
