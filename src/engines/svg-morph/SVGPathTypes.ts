import React from "react";
import {MotionCurveType} from "../advanced-motion/AdvancedMotionTypes";

export type SVGPathConfig = {
  fromPath: string;
  toPath?: string;
  startFrame?: number;
  durationFrames: number;
  easing?: MotionCurveType;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  opacity?: number;
  draw?: boolean;
  morph?: boolean;
  loop?: boolean;
  reverse?: boolean;
};

export type SVGPathEngineProps = SVGPathConfig & {
  width?: number | string;
  height?: number | string;
  viewBox?: string;
  style?: React.CSSProperties;
};

export type SVGPathMorphResult = {
  path: string;
  compatible: boolean;
};

export type SVGPathDrawProps = {
  path: string;
  progress: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  opacity?: number;
};
