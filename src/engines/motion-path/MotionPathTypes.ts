import React from "react";
import {MotionCurveType} from "../advanced-motion/AdvancedMotionTypes";

export type MotionPathPoint = {
  x: number;
  y: number;
};

export type MotionPathType =
  | "linear"
  | "quadratic"
  | "cubic";

export type MotionPathConfig = {
  type: MotionPathType;
  points: MotionPathPoint[];
  startFrame?: number;
  durationFrames: number;
  easing?: MotionCurveType;
  rotateToPath?: boolean;
  offsetX?: number;
  offsetY?: number;
  repeat?: number;
  reverse?: boolean;
  closed?: boolean;
  fromScale?: number;
  toScale?: number;
  fromOpacity?: number;
  toOpacity?: number;
};

export type MotionPathProps = MotionPathConfig & {
  children: React.ReactNode;
  style?: React.CSSProperties;
};

export type MotionPathGuideProps = {
  type: MotionPathType;
  points: MotionPathPoint[];
  color?: string;
  strokeWidth?: number;
  opacity?: number;
};
