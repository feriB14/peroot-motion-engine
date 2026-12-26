import {
  VideoProject,
  VideoScene,
} from "./VideoTypes";

export type VideoTimelineItem = {
  scene: VideoScene;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
};

export const createVideoTimeline = (
  scenes: VideoScene[]
): VideoTimelineItem[] => {
  let currentFrame = 0;

  return scenes.map((scene) => {
    const duration = Math.max(
      1,
      Math.floor(scene.durationFrames)
    );

    const item: VideoTimelineItem = {
      scene,
      startFrame: currentFrame,
      endFrame: currentFrame + duration,
      durationFrames: duration,
    };

    currentFrame += duration;

    return item;
  });
};

export const getVideoDuration = (
  project: VideoProject
): number => {
  return project.scenes.reduce(
    (total, scene) =>
      total + Math.max(
        1,
        Math.floor(scene.durationFrames)
      ),
    0
  );
};

export const getVideoDurationSeconds = (
  project: VideoProject
): number => {
  return getVideoDuration(project) /
    Math.max(1, project.fps);
};

export const validateVideoProject = (
  project: VideoProject
): string[] => {
  const errors: string[] = [];

  if (!project.id) {
    errors.push("Project ID is required");
  }

  if (!project.title) {
    errors.push("Project title is required");
  }

  if (project.width <= 0 || project.height <= 0) {
    errors.push("Invalid video dimensions");
  }

  if (project.fps <= 0) {
    errors.push("Invalid FPS");
  }

  if (project.scenes.length === 0) {
    errors.push("At least one scene is required");
  }

  const sceneIds = new Set<string>();

  for (const scene of project.scenes) {
    if (sceneIds.has(scene.id)) {
      errors.push(
        `Duplicate scene ID: ${scene.id}`
      );
    }

    sceneIds.add(scene.id);

    if (scene.durationFrames <= 0) {
      errors.push(
        `Invalid duration in scene: ${scene.id}`
      );
    }

    const elementIds = new Set<string>();

    for (const element of scene.elements) {
      if (elementIds.has(element.id)) {
        errors.push(
          `Duplicate element ID: ${element.id} in ${scene.id}`
        );
      }

      elementIds.add(element.id);

      if (
        element.type === "image" &&
        !element.assetId
      ) {
        errors.push(
          `Image element ${element.id} needs an assetId`
        );
      }

      if (
        element.type === "text" &&
        element.text === undefined
      ) {
        errors.push(
          `Text element ${element.id} needs text`
        );
      }
    }
  }

  return errors;
};
