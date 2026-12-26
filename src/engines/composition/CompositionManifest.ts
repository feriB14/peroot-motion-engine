import type { VideoComposition } from "./CompositionTypes";

export type CompositionManifest = {
  schemaVersion: 1;
  projectId: string;
  title: string;
  dimensions: {
    width: number;
    height: number;
  };
  fps: number;
  durationFrames: number;
  durationSeconds: number;
  sceneCount: number;
  layerCount: number;
  transitionCount: number;
  generatedAt: number;
};

export function createCompositionManifest(
  composition: VideoComposition
): CompositionManifest {
  return {
    schemaVersion: 1,
    projectId: composition.id,
    title: composition.title,
    dimensions: {
      width: composition.width,
      height: composition.height,
    },
    fps: composition.fps,
    durationFrames: composition.durationFrames,
    durationSeconds: composition.durationSeconds,
    sceneCount: composition.scenes.length,
    layerCount: composition.scenes.reduce(
      (sum, scene) => sum + scene.layers.length,
      0
    ),
    transitionCount: composition.transitions.length,
    generatedAt: Date.now(),
  };
}
