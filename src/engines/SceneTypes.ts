import React from "react";

export type SceneTransitionType =
  | "none"
  | "fade"
  | "slide"
  | "zoom"
  | "wipe";

export type SceneConfig = {
  id: string;
  name: string;
  durationFrames: number;
  component: React.ComponentType;

  transitionIn?: SceneTransitionType;
  transitionOut?: SceneTransitionType;

  transitionDuration?: number;

  background?: string;
  metadata?: Record<string, unknown>;
};

export type SceneTimelineItem = {
  scene: SceneConfig;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
};

export type SceneTimeline = {
  scenes: SceneTimelineItem[];
  totalDuration: number;
  fps: number;
};
