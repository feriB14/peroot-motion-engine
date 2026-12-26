import {
  TransitionConfig,
  TransitionPhase,
} from "./TransitionTypes";

export const createTransition = (
  type: TransitionConfig["type"],
  durationFrames = 30,
  phase: TransitionPhase = "in"
): TransitionConfig => {
  return {
    type,
    durationFrames: Math.max(
      1,
      Math.floor(durationFrames)
    ),
    phase,
  };
};

export const getTransitionProgress = (
  frame: number,
  startFrame: number,
  durationFrames: number
): number => {
  const duration = Math.max(1, durationFrames);

  return Math.max(
    0,
    Math.min(
      1,
      (frame - startFrame) / duration
    )
  );
};

export const getTransitionEndFrame = (
  startFrame: number,
  durationFrames: number
): number => {
  return startFrame + Math.max(
    1,
    Math.floor(durationFrames)
  );
};
