import type { VideoProject } from "../VideoTypes";
import type {
  CompositionScene,
  CompositionTransition,
} from "./CompositionTypes";

export function buildCompositionTransitions(
  project: VideoProject,
  scenes: CompositionScene[]
): CompositionTransition[] {
  const transitions: CompositionTransition[] = [];

  for (let index = 0; index < scenes.length - 1; index++) {
    const current = project.scenes[index];
    const next = project.scenes[index + 1];

    const transitionType =
      current.transitionOut ?? next.transitionIn;

    const requestedDuration =
      current.transitionDuration ??
      next.transitionDuration ??
      30;

    const durationFrames = Math.max(
      0,
      Math.min(
        Math.floor(requestedDuration),
        Math.floor(current.durationFrames / 2),
        Math.floor(next.durationFrames / 2)
      )
    );

    if (!transitionType || durationFrames <= 0) continue;

    transitions.push({
      fromSceneId: current.id,
      toSceneId: next.id,
      type: transitionType,
      startFrame: scenes[index].endFrame - durationFrames,
      durationFrames,
    });
  }

  return transitions;
}
