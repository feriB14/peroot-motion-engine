import {Easing} from "remotion";
import {MotionCurveType} from "./AdvancedMotionTypes";

export const MOTION_CURVES = {
  linear: Easing.linear,

  easeIn: Easing.in(Easing.cubic),

  easeOut: Easing.out(Easing.cubic),

  easeInOut: Easing.inOut(Easing.cubic),

  cubic: Easing.bezier(0.65, 0, 0.35, 1),

  back: Easing.out(Easing.back(1.7)),

  bounce: Easing.out(Easing.bounce),

  elastic: Easing.elastic(1),
};

export const getMotionCurve = (type: MotionCurveType) => {
  if (type === "spring") {
    return Easing.out(Easing.cubic);
  }

  return MOTION_CURVES[type] ?? Easing.linear;
};
