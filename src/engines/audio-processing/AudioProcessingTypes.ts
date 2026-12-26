export type AudioEqualizerBand = {
  frequency: number;
  gainDb: number;
  width?: number;
};

export type AudioCompressorConfig = {
  thresholdDb?: number;
  ratio?: number;
  attackMs?: number;
  releaseMs?: number;
};

export type AudioLimiterConfig = {
  limit?: number;
  attackMs?: number;
  releaseMs?: number;
};

export type AudioNormalizeConfig = {
  integratedLufs?: number;
  truePeakDb?: number;
  loudnessRange?: number;
};

export type AudioProcessingConfig = {
  enabled?: boolean;
  volume?: number;
  highpassHz?: number;
  lowpassHz?: number;
  equalizer?: AudioEqualizerBand[];
  compressor?: AudioCompressorConfig;
  limiter?: AudioLimiterConfig;
  normalize?: AudioNormalizeConfig;
  fadeInSeconds?: number;
  fadeOutSeconds?: number;
};

export type AudioProcessingPlan = {
  valid: boolean;
  filters: string[];
  filterChain: string;
  inputLabel: string;
  outputLabel: string;
  errors: string[];
};
