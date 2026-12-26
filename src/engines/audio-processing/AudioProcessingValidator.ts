import type { AudioProcessingConfig } from "./AudioProcessingTypes";

export function validateAudioProcessingConfig(
  config: AudioProcessingConfig,
  durationSeconds?: number
): string[] {
  const errors: string[] = [];
  const finite = (value: number | undefined) =>
    value === undefined || Number.isFinite(value);

  if (!finite(config.volume) || (config.volume ?? 1) < 0) {
    errors.push("Volume harus berupa angka dan tidak boleh negatif.");
  }

  if (!finite(config.highpassHz) || (config.highpassHz ?? 0) < 0) {
    errors.push("Frekuensi high-pass tidak valid.");
  }

  if (!finite(config.lowpassHz) || (config.lowpassHz ?? 0) < 0) {
    errors.push("Frekuensi low-pass tidak valid.");
  }

  if (
    config.highpassHz &&
    config.lowpassHz &&
    config.highpassHz >= config.lowpassHz
  ) {
    errors.push("High-pass harus lebih rendah dari low-pass.");
  }

  for (const band of config.equalizer ?? []) {
    if (
      !Number.isFinite(band.frequency) ||
      band.frequency <= 0 ||
      !Number.isFinite(band.gainDb) ||
      Math.abs(band.gainDb) > 24 ||
      !Number.isFinite(band.width ?? 1) ||
      (band.width ?? 1) <= 0
    ) {
      errors.push("Konfigurasi equalizer memiliki nilai yang tidak valid.");
      break;
    }
  }

  const compressor = config.compressor;
  if (
    compressor &&
    ((compressor.ratio ?? 2) < 1 ||
      (compressor.thresholdDb ?? -18) > 0 ||
      (compressor.attackMs ?? 20) <= 0 ||
      (compressor.releaseMs ?? 250) <= 0)
  ) {
    errors.push("Konfigurasi compressor tidak valid.");
  }

  const limiter = config.limiter;
  if (
    limiter &&
    ((limiter.limit ?? 0.95) <= 0 ||
      (limiter.limit ?? 0.95) > 1 ||
      (limiter.attackMs ?? 5) <= 0 ||
      (limiter.releaseMs ?? 50) <= 0)
  ) {
    errors.push("Konfigurasi limiter tidak valid.");
  }

  const normalize = config.normalize;
  if (
    normalize &&
    ((normalize.integratedLufs ?? -16) > 0 ||
      (normalize.integratedLufs ?? -16) < -70 ||
      (normalize.truePeakDb ?? -1) > 0 ||
      (normalize.truePeakDb ?? -1) < -9 ||
      (normalize.loudnessRange ?? 11) <= 0)
  ) {
    errors.push("Konfigurasi loudness normalization tidak valid.");
  }

  const fadeIn = config.fadeInSeconds ?? 0;
  const fadeOut = config.fadeOutSeconds ?? 0;

  if (fadeIn < 0 || fadeOut < 0) {
    errors.push("Durasi fade tidak boleh negatif.");
  }

  if (
    durationSeconds !== undefined &&
    fadeIn + fadeOut > durationSeconds
  ) {
    errors.push("Total durasi fade melebihi durasi audio.");
  }

  return errors;
}
