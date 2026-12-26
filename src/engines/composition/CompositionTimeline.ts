import type { CompositionScene } from "./CompositionTypes";

export type CompositionTimelineEntry = {
  sceneId: string;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
};

export function createCompositionTimeline(
  scenes: CompositionScene[]
): CompositionTimelineEntry[] {
  return scenes.map((scene) => ({
    sceneId: scene.id,
    startFrame: scene.startFrame,
    endFrame: scene.endFrame,
    durationFrames: scene.durationFrames,
  }));
}

export function getCompositionFrame(
  frame: number,
  totalFrames: number
): number {
  if (totalFrames <= 0) return 0;

  return Math.min(
    Math.max(0, Math.floor(frame)),
    totalFrames - 1
  );
}

export function findCompositionScene(
  frame: number,
  scenes: CompositionScene[]
): CompositionScene | undefined {
  return scenes.find(
    (scene) =>
      frame >= scene.startFrame &&
      frame < scene.endFrame
  );
}
