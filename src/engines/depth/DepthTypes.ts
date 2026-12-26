import React from "react";

export type DepthTransform = {
  x?: number;
  y?: number;
  z?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  opacity?: number;
};

export type DepthAnimation = {
  from?: DepthTransform;
  to?: DepthTransform;
  startFrame?: number;
  durationFrames?: number;
};

export type DepthObjectConfig = {
  id: string;
  depth?: number;
  animation?: DepthAnimation;
  transform?: DepthTransform;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

export type DepthSceneConfig = {
  perspective?: number;
  perspectiveOrigin?: string;
  preserve3d?: boolean;
  cameraX?: number;
  cameraY?: number;
  cameraZ?: number;
  cameraRotateX?: number;
  cameraRotateY?: number;
  cameraRotateZ?: number;
  background?: string;
};
