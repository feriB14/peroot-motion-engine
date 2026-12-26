import {
  MotionPathPoint,
  MotionPathType,
} from "./MotionPathTypes";

import {getMotionCurve} from "../advanced-motion/MotionCurves";
import {MotionCurveType} from "../advanced-motion/AdvancedMotionTypes";

export const clampProgress = (value: number): number => {
  return Math.max(0, Math.min(1, value));
};

export const easePathProgress = (
  progress: number,
  easing: MotionCurveType = "linear"
): number => {
  return getMotionCurve(easing)(clampProgress(progress));
};

export const getLinearPoint = (
  points: MotionPathPoint[],
  progress: number
): MotionPathPoint => {
  if (points.length === 0) {
    return {x: 0, y: 0};
  }

  if (points.length === 1) {
    return points[0];
  }

  const p = clampProgress(progress);
  const scaled = p * (points.length - 1);
  const index = Math.min(
    Math.floor(scaled),
    points.length - 2
  );

  const local = scaled - index;
  const a = points[index];
  const b = points[index + 1];

  return {
    x: a.x + (b.x - a.x) * local,
    y: a.y + (b.y - a.y) * local,
  };
};

export const getQuadraticPoint = (
  points: MotionPathPoint[],
  progress: number
): MotionPathPoint => {
  if (points.length < 3) {
    return getLinearPoint(points, progress);
  }

  const [p0, p1, p2] = points;
  const t = clampProgress(progress);
  const u = 1 - t;

  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
};

export const getCubicPoint = (
  points: MotionPathPoint[],
  progress: number
): MotionPathPoint => {
  if (points.length < 4) {
    return getLinearPoint(points, progress);
  }

  const [p0, p1, p2, p3] = points;
  const t = clampProgress(progress);
  const u = 1 - t;

  return {
    x:
      u * u * u * p0.x +
      3 * u * u * t * p1.x +
      3 * u * t * t * p2.x +
      t * t * t * p3.x,
    y:
      u * u * u * p0.y +
      3 * u * u * t * p1.y +
      3 * u * t * t * p2.y +
      t * t * t * p3.y,
  };
};

export const getMotionPathPoint = (
  type: MotionPathType,
  points: MotionPathPoint[],
  progress: number
): MotionPathPoint => {
  switch (type) {
    case "quadratic":
      return getQuadraticPoint(points, progress);

    case "cubic":
      return getCubicPoint(points, progress);

    default:
      return getLinearPoint(points, progress);
  }
};

export const getMotionPathAngle = (
  type: MotionPathType,
  points: MotionPathPoint[],
  progress: number
): number => {
  const delta = 0.001;
  const p1 = getMotionPathPoint(
    type,
    points,
    Math.max(0, progress - delta)
  );
  const p2 = getMotionPathPoint(
    type,
    points,
    Math.min(1, progress + delta)
  );

  return Math.atan2(
    p2.y - p1.y,
    p2.x - p1.x
  ) * (180 / Math.PI);
};

export const createMotionPathString = (
  type: MotionPathType,
  points: MotionPathPoint[],
  closed = false
): string => {
  if (points.length === 0) {
    return "";
  }

  const first = points[0];
  let path = `M ${first.x} ${first.y}`;

  if (type === "quadratic" && points.length >= 3) {
    path += ` Q ${points[1].x} ${points[1].y} ${points[2].x} ${points[2].y}`;
  } else if (type === "cubic" && points.length >= 4) {
    path +=
      ` C ${points[1].x} ${points[1].y}` +
      ` ${points[2].x} ${points[2].y}` +
      ` ${points[3].x} ${points[3].y}`;
  } else {
    for (let i = 1; i < points.length; i++) {
      path += ` L ${points[i].x} ${points[i].y}`;
    }
  }

  if (closed) {
    path += " Z";
  }

  return path;
};
