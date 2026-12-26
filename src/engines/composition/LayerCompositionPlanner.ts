import type { VideoScene } from "../VideoTypes";
import type { CompositionLayer } from "./CompositionTypes";

export function buildCompositionLayers(
  scene: VideoScene,
  sceneStartFrame: number
): CompositionLayer[] {
  return scene.elements
    .map((element, index) => {
      const localStart = Math.max(
        0,
        Math.floor(element.startFrame ?? 0)
      );

      const requestedDuration = Math.max(
        1,
        Math.floor(
          element.durationFrames ??
            scene.durationFrames - localStart
        )
      );

      const localEnd = Math.min(
        scene.durationFrames,
        localStart + requestedDuration
      );

      return {
        id: element.id,
        sceneId: scene.id,
        element,
        startFrame: sceneStartFrame + localStart,
        endFrame: sceneStartFrame + localEnd,
        durationFrames: Math.max(0, localEnd - localStart),
        zIndex: index,
      };
    })
    .filter((layer) => layer.durationFrames > 0)
    .sort((a, b) => a.zIndex - b.zIndex);
}
