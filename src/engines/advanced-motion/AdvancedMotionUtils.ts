import {interpolate} from "remotion";
import {
  AdvancedMotionConfig,
  MotionValues,
  StaggerConfig,
} from "./AdvancedMotionTypes";
import {getMotionCurve} from "./MotionCurves";

export const calculateMotionProgress = (
  frame: number,
  startFrame: number,
  durationFrames: number,
  easing: AdvancedMotionConfig["easing"] = "easeOut",
) => {
  const progress = interpolate(
    frame,
    [
      startFrame,
      startFrame + Math.max(1, durationFrames),
    ],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: getMotionCurve(easing ?? "easeOut"),
    },
  );

  return progress;
};

export const interpolateMotionValues = (
  from: MotionValues = {},
  to: MotionValues = {},
  progress: number,
): MotionValues => {
  const keys: Array<keyof MotionValues> = [
    "x",
    "y",
    "z",
    "scale",
    "rotateX",
    "rotateY",
    "rotateZ",
    "opacity",
  ];

  const result: MotionValues = {};

  keys.forEach((key) => {
    const start = from[key];
    const end = to[key];

    if (start === undefined && end === undefined) return;

    const a = start ?? (
      key === "scale" || key === "opacity" ? 1 : 0
    );

    const b = end ?? a;

    result[key] = a + (b - a) * progress;
  });

  return result;
};

export const calculateStaggerDelay = (
  index: number,
  staggerFrames: number,
  startFrame = 0,
) => {
  return startFrame + index * staggerFrames;
};

export const createStaggerConfigs = (
  count: number,
  config: StaggerConfig = {},
): AdvancedMotionConfig[] => {
  const result: AdvancedMotionConfig[] = [];

  for (let i = 0; i < count; i++) {
    result.push({
      startFrame: calculateStaggerDelay(
        i,
        config.staggerFrames ?? 8,
        config.startFrame ?? 0,
      ),
      durationFrames: config.durationFrames ?? 45,
      easing: config.easing ?? "easeOut",
    });
  }

  return result;
};

export const mergeMotionValues = (
  base: MotionValues,
  override: MotionValues,
): MotionValues => ({
  ...base,
  ...override,
});
