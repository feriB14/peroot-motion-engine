import type { NarrationSegment } from "../voice-narration/NarrationTypes";

export type AudioDynamicsConfig = {
  enabled?: boolean;
  duckingEnabled?: boolean;
  duckingLevel?: number;
  attackFrames?: number;
  releaseFrames?: number;
  energySmoothing?: number;
  visualEnergyResponse?: number;
};

export const getAudioEnergyAtFrame = (
  spectrumFrames: number[][] | undefined,
  frame: number,
  smoothingWindow = 3
): number => {
  if (!spectrumFrames?.length) return 0;

  const window = Math.max(1, Math.floor(smoothingWindow));
  const start = Math.max(0, Math.floor(frame) - window + 1);
  const end = Math.min(
    spectrumFrames.length - 1,
    Math.floor(frame)
  );

  let total = 0;
  let count = 0;

  for (let i = start; i <= end; i++) {
    const values = spectrumFrames[i];

    if (!values?.length) continue;

    const energy = values.reduce(
      (sum, value) => sum + Math.max(0, value),
      0
    ) / values.length;

    total += energy;
    count++;
  }

  return count > 0
    ? Math.max(0, Math.min(1, total / count))
    : 0;
};

export const getNarrationDuckingGain = (
  frame: number,
  segments: NarrationSegment[] = [],
  config: AudioDynamicsConfig = {}
): number => {
  if (
    config.enabled === false ||
    config.duckingEnabled !== true
  ) {
    return 1;
  }

  const duckLevel = Math.max(
    0,
    Math.min(1, config.duckingLevel ?? 0.3)
  );

  const attack = Math.max(1, config.attackFrames ?? 8);
  const release = Math.max(1, config.releaseFrames ?? 15);

  let activity = 0;

  for (const segment of segments) {
    const start = segment.startFrame;
    const end = start + segment.durationFrames;

    let current = 0;

    if (frame >= start && frame <= end) {
      current = Math.min(1, (frame - start + 1) / attack);
    } else if (frame > end && frame <= end + release) {
      current = Math.max(0, 1 - (frame - end) / release);
    }

    activity = Math.max(activity, current);
  }

  return 1 - activity * (1 - duckLevel);
};

export const applyAudioEnergyResponse = (
  value: number,
  energy: number,
  response = 0
): number => {
  const amount = Math.max(0, Math.min(3, response));

  return Math.max(
    0,
    Math.min(1, value * (1 + energy * amount))
  );
};
