import type {
  AudioProcessingConfig,
} from "./AudioProcessingTypes";

const number = (value: number) =>
  Number(value.toFixed(4)).toString();

export function buildAudioProcessingFilters(
  config: AudioProcessingConfig,
  durationSeconds?: number
): string[] {
  if (config.enabled === false) return [];

  const filters: string[] = [];

  if ((config.volume ?? 1) !== 1) {
    filters.push(`volume=${number(config.volume ?? 1)}`);
  }

  if (config.highpassHz && config.highpassHz > 0) {
    filters.push(`highpass=f=${number(config.highpassHz)}`);
  }

  if (config.lowpassHz && config.lowpassHz > 0) {
    filters.push(`lowpass=f=${number(config.lowpassHz)}`);
  }

  for (const band of config.equalizer ?? []) {
    filters.push(
      `equalizer=f=${number(band.frequency)}` +
      `:width_type=o:width=${number(band.width ?? 1)}` +
      `:g=${number(band.gainDb)}`
    );
  }

  if (config.compressor) {
    const c = config.compressor;
    const threshold = Math.pow(10, (c.thresholdDb ?? -18) / 20);
    filters.push(
      `acompressor=threshold=${number(threshold)}` +
      `:ratio=${number(c.ratio ?? 2)}` +
      `:attack=${number(c.attackMs ?? 20)}` +
      `:release=${number(c.releaseMs ?? 250)}`
    );
  }

  if (config.normalize) {
    const n = config.normalize;
    filters.push(
      `loudnorm=I=${number(n.integratedLufs ?? -16)}` +
      `:TP=${number(n.truePeakDb ?? -1)}` +
      `:LRA=${number(n.loudnessRange ?? 11)}`
    );
  }

  if (config.limiter) {
    const l = config.limiter;
    filters.push(
      `alimiter=limit=${number(l.limit ?? 0.95)}` +
      `:attack=${number(l.attackMs ?? 5)}` +
      `:release=${number(l.releaseMs ?? 50)}`
    );
  }

  const fadeIn = config.fadeInSeconds ?? 0;
  const fadeOut = config.fadeOutSeconds ?? 0;

  if (fadeIn > 0) {
    filters.push(`afade=t=in:st=0:d=${number(fadeIn)}`);
  }

  if (fadeOut > 0 && durationSeconds !== undefined) {
    const start = Math.max(0, durationSeconds - fadeOut);
    filters.push(
      `afade=t=out:st=${number(start)}:d=${number(fadeOut)}`
    );
  }

  return filters;
}
