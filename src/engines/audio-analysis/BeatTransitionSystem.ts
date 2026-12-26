import type { VideoProject } from "../VideoTypes";

export type BeatTransitionPreset =
  | "subtle"
  | "balanced"
  | "energetic"
  | "cinematic";

export type BeatTransitionConfig = {
  enabled?: boolean;
  preset?: BeatTransitionPreset;
  minFrames?: number;
  maxFrames?: number;
  toleranceFrames?: number;
  durationRatio?: number;
};

const PRESET_RATIOS: Record<BeatTransitionPreset, number> = {
  subtle: 0.25,
  balanced: 0.5,
  energetic: 0.75,
  cinematic: 0.4,
};

const clamp = (
  value: number,
  min: number,
  max: number
): number => Math.max(min, Math.min(max, value));

export const getBeatInterval = (
  project: VideoProject,
  targetFrame: number
): number | null => {
  const beats = project.beatFrames;

  if (beats && beats.length >= 2) {
    const sorted = [...new Set(
      beats.filter(Number.isFinite).sort((a, b) => a - b)
    )];

    let nearestIndex = 0;
    let nearestDistance = Infinity;

    sorted.forEach((beat, index) => {
      const distance = Math.abs(beat - targetFrame);

      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    const intervals: number[] = [];

    if (nearestIndex > 0) {
      intervals.push(
        sorted[nearestIndex] - sorted[nearestIndex - 1]
      );
    }

    if (nearestIndex < sorted.length - 1) {
      intervals.push(
        sorted[nearestIndex + 1] - sorted[nearestIndex]
      );
    }

    const valid = intervals.filter(
      (value) => value > 0 && Number.isFinite(value)
    );

    if (valid.length > 0) {
      return valid.reduce((a, b) => a + b, 0) / valid.length;
    }
  }

  if (project.beatBpm && project.beatBpm > 0 && project.fps > 0) {
    return (project.fps * 60) / project.beatBpm;
  }

  return null;
};

export const getBeatTransitionDuration = (
  project: VideoProject,
  sceneIndex: number,
  sceneDuration: number,
  fallbackDuration: number
): number => {
  const config = project.beatTransition;

  if (config?.enabled !== true) {
    return clamp(
      Math.round(fallbackDuration),
      1,
      Math.max(1, Math.floor(sceneDuration / 2))
    );
  }

  let sceneStart = 0;

  for (let i = 0; i < sceneIndex; i++) {
    sceneStart += Math.max(
      1,
      project.scenes[i]?.durationFrames ?? 1
    );
  }

  const sceneEnd = sceneStart + sceneDuration;
  const tolerance = Math.max(0, config.toleranceFrames ?? 8);

  const interval = getBeatInterval(project, sceneEnd);

  if (interval === null) {
    return clamp(
      Math.round(fallbackDuration),
      1,
      Math.max(1, Math.floor(sceneDuration / 2))
    );
  }

  const beats = project.beatFrames ?? [];

  if (beats.length > 0) {
    const nearestDistance = Math.min(
      ...beats.map((beat) => Math.abs(beat - sceneEnd))
    );

    if (nearestDistance > tolerance) {
      return clamp(
        Math.round(fallbackDuration),
        1,
        Math.max(1, Math.floor(sceneDuration / 2))
      );
    }
  }

  const preset = config.preset ?? "balanced";
  const ratio =
    config.durationRatio ??
    PRESET_RATIOS[preset];

  const desired = interval * ratio;

  return Math.round(
    clamp(
      desired,
      Math.max(1, config.minFrames ?? 4),
      Math.min(
        config.maxFrames ?? 60,
        Math.max(1, Math.floor(sceneDuration / 2))
      )
    )
  );
};
