import {
  VideoScene,
  VideoElement,
} from "./VideoTypes";

export type TimelineItem<T> = {
  id: string;
  item: T;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
};

export type SceneTimeline = TimelineItem<VideoScene>;

export type ElementTimeline = TimelineItem<VideoElement>;

export type TimelineTrack = {
  id: string;
  name: string;
  elements: ElementTimeline[];
};

export type ProjectTimeline = {
  scenes: SceneTimeline[];
  totalFrames: number;
  fps: number;
};
