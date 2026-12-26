import type {
  SceneTimingConfig,
  SceneTimingInput,
  SceneTimingResult,
} from "./SceneTimingTypes";

import { createTimedScenes } from "./SceneTimingUtils";

export function generateSceneTiming(
  scenes: SceneTimingInput[],
  config: SceneTimingConfig
): SceneTimingResult {
  const timedScenes = createTimedScenes(
    scenes,
    config
  );

  const totalDurationFrames =
    timedScenes.length > 0
      ? timedScenes[timedScenes.length - 1].endFrame
        + timedScenes[timedScenes.length - 1].pauseAfterFrames
      : 0;

  return {
    scenes: timedScenes,
    totalDurationFrames,
    totalDurationSeconds:
      totalDurationFrames / config.fps,
  };
}
