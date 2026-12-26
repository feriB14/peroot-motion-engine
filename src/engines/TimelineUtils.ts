import {
  VideoProject,
  VideoScene,
  VideoElement,
} from "./VideoTypes";

import {
  TimelineItem,
  SceneTimeline,
  ElementTimeline,
  ProjectTimeline,
} from "./TimelineTypes";

export const createTimelineItem = <T extends { id: string }>(
  item: T,
  startFrame: number,
  durationFrames: number
): TimelineItem<T> => {
  const duration = Math.max(
    1,
    Math.floor(durationFrames)
  );

  return {
    id: item.id,
    item,
    startFrame,
    endFrame: startFrame + duration,
    durationFrames: duration,
  };
};

export const createSceneTimeline = (
  scenes: VideoScene[]
): SceneTimeline[] => {
  let currentFrame = 0;

  return scenes.map((scene) => {
    const timelineItem = createTimelineItem(
      scene,
      currentFrame,
      scene.durationFrames
    );

    currentFrame = timelineItem.endFrame;

    return timelineItem;
  });
};

export const createElementTimeline = (
  elements: VideoElement[],
  sceneDuration: number
): ElementTimeline[] => {
  return elements.map((element) => {
    const startFrame = Math.max(
      0,
      Math.floor(element.startFrame ?? 0)
    );

    const remainingFrames = Math.max(
      1,
      sceneDuration - startFrame
    );

    const duration = Math.min(
      Math.max(
        1,
        Math.floor(
          element.durationFrames ?? remainingFrames
        )
      ),
      remainingFrames
    );

    return createTimelineItem(
      element,
      startFrame,
      duration
    );
  });
};

export const createProjectTimeline = (
  project: VideoProject
): ProjectTimeline => {
  const scenes = createSceneTimeline(
    project.scenes
  );

  const totalFrames = scenes.length > 0
    ? scenes[scenes.length - 1].endFrame
    : 0;

  return {
    scenes,
    totalFrames,
    fps: project.fps,
  };
};

export const findTimelineItemAtFrame = <
  T extends { id: string }
>(
  timeline: TimelineItem<T>[],
  frame: number
): TimelineItem<T> | undefined => {
  return timeline.find(
    (item) =>
      frame >= item.startFrame &&
      frame < item.endFrame
  );
};

export const getTimelineDurationSeconds = (
  totalFrames: number,
  fps: number
): number => {
  return totalFrames / Math.max(1, fps);
};

export const validateElementTimeline = (
  elements: VideoElement[],
  sceneDuration: number
): string[] => {
  const errors: string[] = [];

  for (const element of elements) {
    const start = element.startFrame ?? 0;
    const duration = element.durationFrames;

    if (start < 0) {
      errors.push(
        `Negative startFrame: ${element.id}`
      );
    }

    if (duration !== undefined && duration <= 0) {
      errors.push(
        `Invalid durationFrames: ${element.id}`
      );
    }

    if (
      duration !== undefined &&
      start + duration > sceneDuration
    ) {
      errors.push(
        `Element exceeds scene duration: ${element.id}`
      );
    }
  }

  return errors;
};
