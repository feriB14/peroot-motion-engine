import React from "react";

export type TransitionType =
  | "none"
  | "fade"
  | "slide"
  | "zoom"
  | "wipe"
  | "rotate"
  | "blur";

export type TransitionPhase = "in" | "out";

export type TransitionDirection =
  | "left"
  | "right"
  | "up"
  | "down";

export type TransitionConfig = {
  type: TransitionType;
  phase?: TransitionPhase;
  direction?: TransitionDirection;
  durationFrames?: number;
  startFrame?: number;
  easing?: (value: number) => number;
};

export type TransitionProps = TransitionConfig & {
  children: React.ReactNode;
};
