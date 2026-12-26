import type { VideoProject, VideoScene } from "../VideoTypes";

export type BeatSceneTimingConfig = {
  enabled?: boolean;
  toleranceFrames?: number;
  minSceneFrames?: number;
  maxSceneFrames?: number;
};

export const buildBeatDrivenSceneTiming = (
  project: VideoProject
): VideoProject => {
  const beats = project.beatFrames;

  if (
    !project.beatSync?.enabled ||
    !beats ||
    beats.length === 0 ||
    project.scenes.length < 2
  ) {
    return project;
  }

  const config = project.beatSync;
  const tolerance = Math.max(0, config.toleranceFrames ?? 8);
  const minFrames = Math.max(1, config.minSceneFrames ?? 1);
  const maxFrames = Math.max(
    minFrames,
    config.maxSceneFrames ?? Infinity
  );

  const scenes = project.scenes;
  const totalFrames = scenes.reduce(
    (sum, scene) => sum + Math.max(1, scene.durationFrames),
    0
  );

  const sortedBeats = [...new Set(
    beats
      .filter(Number.isFinite)
      .map((frame) => Math.round(frame))
      .filter((frame) => frame >= 0 && frame <= totalFrames)
  )].sort((a, b) => a - b);

  if (sortedBeats.length === 0) return project;

  const boundaries: number[] = [0];
  let originalBoundary = 0;

  for (let i = 0; i < scenes.length - 1; i++) {
    originalBoundary += Math.max(1, scenes[i].durationFrames);

    const remainingScenes = scenes.length - i - 1;
    const previousBoundary = boundaries[i];

    const lowerBound = Math.max(
      previousBoundary + minFrames,
      totalFrames - remainingScenes * maxFrames
    );

    const upperBound = Math.min(
      previousBoundary + maxFrames,
      totalFrames - remainingScenes * minFrames
    );

    const ideal = Math.max(
      lowerBound,
      Math.min(upperBound, originalBoundary)
    );

    let selected = ideal;
    let nearestDistance = tolerance + 1;

    for (const beat of sortedBeats) {
      if (beat < lowerBound || beat > upperBound) continue;

      const distance = Math.abs(beat - ideal);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        selected = beat;
      }
    }

    boundaries.push(selected);
  }

  boundaries.push(totalFrames);

  const adjustedScenes: VideoScene[] = scenes.map(
    (scene, index) => ({
      ...scene,
      durationFrames: Math.max(
        1,
        boundaries[index + 1] - boundaries[index]
      ),
    })
  );

  return {
    ...project,
    scenes: adjustedScenes,
  };
};
