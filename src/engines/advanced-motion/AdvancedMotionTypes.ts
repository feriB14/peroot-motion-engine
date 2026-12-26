import React from "react";

export type MotionCurveType =
  | "linear"
  | "easeIn"
  | "easeOut"
  | "easeInOut"
  | "cubic"
  | "back"
  | "bounce"
  | "elastic"
  | "spring";

export type MotionValues = {
  x?: number;
  y?: number;
  z?: number;
  scale?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  opacity?: number;
};

export type SpringConfig = {
  damping?: number;
  stiffness?: number;
  mass?: number;
};

export type AdvancedMotionConfig = {
  from?: MotionValues;
  to?: MotionValues;
  startFrame?: number;
  durationFrames?: number;
  delayFrames?: number;
  easing?: MotionCurveType;
  springConfig?: SpringConfig;
  repeat?: boolean;
};

export type AdvancedMotionProps = AdvancedMotionConfig & {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
};

export type StaggerConfig = {
  startFrame?: number;
  staggerFrames?: number;
  durationFrames?: number;
  easing?: MotionCurveType;
};
