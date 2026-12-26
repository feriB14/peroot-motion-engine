export type BeatEnvelope = {
  intensity: number;
  progress: number;
  elapsedFrames: number;
  intervalFrames: number;
};

export const getBeatEnvelope = (
  frame: number,
  beatFrames: number[],
  fps: number,
  bpm?: number
): BeatEnvelope => {
  const beats = [...new Set(
    beatFrames
      .filter(Number.isFinite)
      .map(Math.round)
      .sort((a, b) => a - b)
  )];

  let previous = -1;
  let next = -1;

  for (const beat of beats) {
    if (beat <= frame) previous = beat;
    if (beat > frame) {
      next = beat;
      break;
    }
  }

  let interval = 0;

  if (previous >= 0 && next > previous) {
    interval = next - previous;
  } else if (beats.length >= 2) {
    const differences = beats.slice(1).map(
      (beat, index) => beat - beats[index]
    ).filter((value) => value > 0);

    interval = differences.length
      ? differences.reduce((a, b) => a + b, 0) / differences.length
      : 0;
  }

  if (interval <= 0 && bpm && bpm > 0 && fps > 0) {
    interval = (fps * 60) / bpm;
  }

  if (interval <= 0) {
    return {
      intensity: 0,
      progress: 1,
      elapsedFrames: 0,
      intervalFrames: 0,
    };
  }

  if (previous < 0) {
    return {
      intensity: 0,
      progress: 1,
      elapsedFrames: 0,
      intervalFrames: interval,
    };
  }

  const elapsed = Math.max(0, frame - previous);
  const progress = Math.min(1, elapsed / interval);

  return {
    intensity: Math.max(0, 1 - progress),
    progress,
    elapsedFrames: elapsed,
    intervalFrames: interval,
  };
};
