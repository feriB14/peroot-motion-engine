import {
  SceneConfig,
  SceneTimelineItem,
} from "./SceneTypes";

export const findSceneAtFrame = (
  timeline: SceneTimelineItem[],
  frame: number
): SceneTimelineItem | undefined => {
  return timeline.find(
    (item) =>
      frame >= item.startFrame &&
      frame < item.endFrame
  );
};

export const getSceneStartFrame = (
  scenes: SceneConfig[],
  sceneId: string
): number => {
  let currentFrame = 0;

  for (const scene of scenes) {
    if (scene.id === sceneId) {
      return currentFrame;
    }

    currentFrame += Math.max(
      1,
      Math.floor(scene.durationFrames)
    );
  }

  return -1;
};

export const getSceneEndFrame = (
  scenes: SceneConfig[],
  sceneId: string
): number => {
  const start = getSceneStartFrame(scenes, sceneId);

  if (start < 0) return -1;

  const scene = scenes.find((item) => item.id === sceneId);

  return start + Math.max(
    1,
    Math.floor(scene!.durationFrames)
  );
};
