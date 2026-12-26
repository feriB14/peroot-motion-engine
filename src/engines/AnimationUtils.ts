import {
  AnimationConfig,
} from "./AnimationTypes";

export const createAnimation = (
  type: AnimationConfig["type"],
  durationFrames = 30,
  intensity = 100
): AnimationConfig => {
  return {
    type,
    durationFrames: Math.max(
      1,
      Math.floor(durationFrames)
    ),
    intensity,
  };
};

export const calculateStaggerDelay = (
  index: number,
  staggerFrames = 8
): number => {
  return Math.max(
    0,
    index * staggerFrames
  );
};

export const calculateAnimationEnd = (
  startFrame: number,
  durationFrames: number,
  delayFrames = 0
): number => {
  return (
    startFrame +
    delayFrames +
    durationFrames
  );
};

export const createStaggerAnimations = <T,>(
  items: T[],
  staggerFrames = 8
) => {
  return items.map((item, index) => ({
    item,
    delayFrames: calculateStaggerDelay(
      index,
      staggerFrames
    ),
  }));
};
