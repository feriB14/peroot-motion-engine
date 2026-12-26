export type AudioMasteringConfig = {
  enabled?: boolean;
  normalize?: boolean;
  limiter?: boolean;
  targetPeak?: number;
  ceiling?: number;
  maxGain?: number;
};

export type AudioMasteringAnalysis = {
  peak: number;
  average: number;
  normalizationGain: number;
  frameCount: number;
};

const clamp = (
  value: number,
  min: number,
  max: number
): number => Math.max(min, Math.min(max, value));

export const analyzeAudioMastering = (
  spectrumFrames: number[][] = [],
  config: AudioMasteringConfig = {}
): AudioMasteringAnalysis => {
  let peak = 0;
  let total = 0;
  let count = 0;

  for (const frame of spectrumFrames) {
    for (const value of frame) {
      if (!Number.isFinite(value)) continue;

      const level = Math.max(0, value);
      peak = Math.max(peak, level);
      total += level;
      count++;
    }
  }

  const targetPeak = clamp(config.targetPeak ?? 0.85, 0.01, 1);
  const maxGain = Math.max(1, config.maxGain ?? 2);

  const normalizationGain =
    config.normalize === false || peak <= 0
      ? 1
      : clamp(targetPeak / peak, 0.1, maxGain);

  return {
    peak,
    average: count > 0 ? total / count : 0,
    normalizationGain,
    frameCount: spectrumFrames.length,
  };
};

export const getAudioMasteringGain = (
  frame: number,
  spectrumFrames: number[][] = [],
  config: AudioMasteringConfig = {}
): number => {
  if (config.enabled === false) return 1;

  const analysis = analyzeAudioMastering(
    spectrumFrames,
    config
  );

  let gain = analysis.normalizationGain;

  if (config.limiter !== false) {
    const frameData = spectrumFrames[Math.floor(frame)];

    if (frameData?.length) {
      const framePeak = Math.max(
        0,
        ...frameData.filter(Number.isFinite)
      );

      const ceiling = clamp(config.ceiling ?? 0.95, 0.01, 1);
      const predictedPeak = framePeak * gain;

      if (predictedPeak > ceiling && predictedPeak > 0) {
        gain *= ceiling / predictedPeak;
      }
    }
  }

  return clamp(gain, 0, Math.max(1, config.maxGain ?? 2));
};
