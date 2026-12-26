import type { VideoProject } from "../VideoTypes";
import type { CompositionScene } from "./CompositionTypes";
import { buildCompositionLayers } from "./LayerCompositionPlanner";

export function buildCompositionScenes(
  project: VideoProject
): CompositionScene[] {
  let currentFrame = 0;

  return project.scenes.map((scene) => {
    const startFrame = currentFrame;
    const durationFrames = Math.max(
      1,
      Math.floor(scene.durationFrames)
    );
    const endFrame = startFrame + durationFrames;

    currentFrame = endFrame;

    return {
      id: scene.id,
      name: scene.name,
      startFrame,
      endFrame,
      durationFrames,
      background: scene.background ?? "#000000",
      layers: buildCompositionLayers(scene, startFrame),
      camera: scene.camera,
    };
  });
}
