import type { VideoProject } from "../VideoTypes";
import type {
  CompositionPlan,
  VideoComposition,
} from "./CompositionTypes";
import {
  validateVideoProject,
  validateComposition,
} from "./CompositionValidator";
import { buildCompositionScenes } from "./SceneCompositionPlanner";
import { buildCompositionTransitions } from "./TransitionCompositionPlanner";

export function buildVideoComposition(
  project: VideoProject
): CompositionPlan {
  const projectValidation = validateVideoProject(project);

  const scenes = projectValidation.valid
    ? buildCompositionScenes(project)
    : [];

  const transitions = projectValidation.valid
    ? buildCompositionTransitions(project, scenes)
    : [];

  const durationFrames = scenes.reduce(
    (maximum, scene) => Math.max(maximum, scene.endFrame),
    0
  );

  const composition: VideoComposition = {
    id: project.id,
    title: project.title,
    width: project.width,
    height: project.height,
    fps: project.fps,
    durationFrames,
    durationSeconds:
      project.fps > 0 ? durationFrames / project.fps : 0,
    scenes,
    transitions,
    sourceProject: project,
  };

  const compositionValidation = validateComposition(composition);

  return {
    composition,
    validation: {
      valid:
        projectValidation.valid &&
        compositionValidation.valid,
      errors: [
        ...projectValidation.errors,
        ...compositionValidation.errors,
      ],
      warnings: [
        ...projectValidation.warnings,
        ...compositionValidation.warnings,
      ],
    },
    generatedAt: Date.now(),
  };
}
