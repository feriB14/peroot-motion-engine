export type AudioBeatConfig = {
  sampleRate: number;
  fps: number;
  windowSize?: number;
  hopSize?: number;
  sensitivity?: number;
  minIntervalSeconds?: number;
};

export type AudioBeat = {
  sampleIndex: number;
  timeSeconds: number;
  frame: number;
  strength: number;
};

export type AudioBeatResult = {
  bpm: number;
  beats: AudioBeat[];
  beatFrames: number[];
  durationSeconds: number;
};

export const detectAudioBeats = (
  samples: Float32Array,
  config: AudioBeatConfig
): AudioBeatResult => {
  const {
    sampleRate,
    fps,
    windowSize = 1024,
    hopSize = 256,
    sensitivity = 1.35,
    minIntervalSeconds = 0.22,
  } = config;

  if (sampleRate <= 0 || fps <= 0) {
    throw new Error("sampleRate dan fps harus lebih besar dari nol.");
  }

  if (windowSize < 32 || hopSize < 1) {
    throw new Error("Ukuran window atau hop tidak valid.");
  }

  if (samples.length < windowSize) {
    return {
      bpm: 0,
      beats: [],
      beatFrames: [],
      durationSeconds: samples.length / sampleRate,
    };
  }

  const energies: number[] = [];
  const positions: number[] = [];

  for (
    let offset = 0;
    offset + windowSize <= samples.length;
    offset += hopSize
  ) {
    let energy = 0;

    for (let i = 0; i < windowSize; i++) {
      const value = samples[offset + i];
      energy += value * value;
    }

    energies.push(Math.sqrt(energy / windowSize));
    positions.push(offset);
  }

  const flux: number[] = [0];

  for (let i = 1; i < energies.length; i++) {
    flux.push(Math.max(0, energies[i] - energies[i - 1]));
  }

  const beats: AudioBeat[] = [];
  const historySize = 43;
  const minimumDistance =
    minIntervalSeconds * sampleRate;

  let lastBeatSample = -Infinity;

  for (let i = 2; i < flux.length - 1; i++) {
    const from = Math.max(0, i - historySize);

    let total = 0;
    let totalSquared = 0;
    let count = 0;

    for (let j = from; j < i; j++) {
      total += flux[j];
      totalSquared += flux[j] * flux[j];
      count++;
    }

    if (count === 0) continue;

    const mean = total / count;
    const variance = Math.max(
      0,
      totalSquared / count - mean * mean
    );
    const deviation = Math.sqrt(variance);

    const threshold = mean + sensitivity * deviation;
    const current = flux[i];

    const isPeak =
      current > threshold &&
      current >= flux[i - 1] &&
      current > flux[i + 1];

    const sampleIndex = positions[i];

    if (
      !isPeak ||
      sampleIndex - lastBeatSample < minimumDistance
    ) {
      continue;
    }

    const strength = Math.max(
      0,
      Math.min(
        1,
        (current - threshold) /
          Math.max(current, 0.000001)
      )
    );

    beats.push({
      sampleIndex,
      timeSeconds: sampleIndex / sampleRate,
      frame: Math.round(
        (sampleIndex / sampleRate) * fps
      ),
      strength,
    });

    lastBeatSample = sampleIndex;
  }

  const intervals: number[] = [];

  for (let i = 1; i < beats.length; i++) {
    const interval =
      beats[i].timeSeconds - beats[i - 1].timeSeconds;

    if (interval > 0) intervals.push(interval);
  }

  const averageInterval =
    intervals.length > 0
      ? intervals.reduce((sum, value) => sum + value, 0) /
        intervals.length
      : 0;

  return {
    bpm: averageInterval > 0
      ? Math.round(60 / averageInterval)
      : 0,
    beats,
    beatFrames: beats.map((beat) => beat.frame),
    durationSeconds: samples.length / sampleRate,
  };
};
