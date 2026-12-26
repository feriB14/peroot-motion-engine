import type {
  SceneTimingConfig,
  SceneTimingInput,
  TimedScene,
} from "./SceneTimingTypes";

export function countWords(text = ""): number {
  const trimmed = text.trim();

  if (!trimmed) return 0;

  return trimmed.split(/\s+/).length;
}

export function estimateReadingFrames(
  text: string,
  config: SceneTimingConfig
): number {
  const words = countWords(text);

  if (words === 0) return 0;

  const seconds =
    (words / config.wordsPerMinute) * 60;

  return Math.ceil(seconds * config.fps);
}

export function getVisualWeightFrames(
  weight: SceneTimingInput["visualWeight"]
): number {
  switch (weight) {
    case "light":
      return 0;

    case "heavy":
      return 45;

    default:
      return 15;
  }
}

export function calculateSceneDuration(
  scene: SceneTimingInput,
  config: SceneTimingConfig
): {
  durationFrames: number;
  narrationDurationFrames: number;
  estimatedReadingFrames: number;
} {
  const narrationDurationFrames =
    scene.narrationDurationFrames ?? 0;

  const estimatedReadingFrames =
    estimateReadingFrames(
      scene.subtitleText ?? scene.narrationText ?? "",
      config
    );

  const visualFrames = getVisualWeightFrames(
    scene.visualWeight
  );

  const contentDuration = Math.max(
    narrationDurationFrames * config.narrationWeight,
    estimatedReadingFrames * config.subtitleWeight,
    estimatedReadingFrames,
    visualFrames
  );

  const minimum =
    scene.minimumDurationFrames ??
    config.minimumDurationFrames;

  const maximum =
    scene.maximumDurationFrames ??
    config.maximumDurationFrames;

  const durationFrames = Math.min(
    maximum,
    Math.max(minimum, Math.ceil(contentDuration))
  );

  return {
    durationFrames,
    narrationDurationFrames,
    estimatedReadingFrames,
  };
}

export function createTimedScenes(
  scenes: SceneTimingInput[],
  config: SceneTimingConfig
): TimedScene[] {
  let currentFrame = 0;

  return scenes.map((scene, index) => {
    const timing = calculateSceneDuration(
      scene,
      config
    );

    const pauseAfterFrames =
      scene.pauseAfterFrames ??
      (index < scenes.length - 1
        ? config.pauseBetweenScenesFrames
        : 0);

    const timedScene: TimedScene = {
      id: scene.id,
      startFrame: currentFrame,
      durationFrames: timing.durationFrames,
      endFrame:
        currentFrame + timing.durationFrames,
      narrationDurationFrames:
        timing.narrationDurationFrames,
      estimatedReadingFrames:
        timing.estimatedReadingFrames,
      pauseAfterFrames,
    };

    currentFrame =
      timedScene.endFrame + pauseAfterFrames;

    return timedScene;
  });
}
