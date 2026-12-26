import {
  PCMData,
  AudioAnalysisConfig,
  AnalyzedAudioData,
  AnalyzedAudioFrame,
} from "./AudioAnalysisTypes";

import {
  createHannWindow,
  applyWindow,
  performFFT,
  calculateRMS,
  isPowerOfTwo,
} from "./FFTUtils";

import {
  calculateBandEnergy,
  extractFrequencyBins,
} from "./AudioBandUtils";

import {
  detectBeats,
} from "./BeatDetection";

export const analyzePCM = (
  pcm: PCMData,
  config: AudioAnalysisConfig
): AnalyzedAudioData => {
  const {
    samples,
    sampleRate,
  } = pcm;

  const fps = config.fps;
  const fftSize = config.fftSize ?? 2048;
  const hopSize = config.hopSize ??
    Math.round(sampleRate / fps);

  if (!Number.isFinite(sampleRate) || sampleRate <= 0) {
    throw new Error("Sample rate tidak valid.");
  }

  if (!Number.isFinite(fps) || fps <= 0) {
    throw new Error("FPS harus lebih besar dari nol.");
  }

  if (!isPowerOfTwo(fftSize)) {
    throw new Error("FFT size harus berupa pangkat dua.");
  }

  if (hopSize <= 0) {
    throw new Error("Hop size tidak valid.");
  }

  if (samples.length === 0) {
    throw new Error("Sampel audio kosong.");
  }

  const window = createHannWindow(fftSize);
  const frameCount = Math.ceil(samples.length / hopSize);

  const frames: AnalyzedAudioFrame[] = [];

  for (let frameIndex = 0; frameIndex < frameCount; frameIndex++) {
    const start = frameIndex * hopSize;

    const segment = new Array(fftSize).fill(0);

    for (let i = 0; i < fftSize; i++) {
      segment[i] = samples[start + i] ?? 0;
    }

    const rms = calculateRMS(
      segment.slice(0, Math.min(hopSize, fftSize))
    );

    const windowed = applyWindow(segment, window);
    const fft = performFFT(windowed);

    const bands = calculateBandEnergy(
      fft.magnitudes,
      sampleRate,
      fftSize,
      config.bassRange,
      config.midRange,
      config.trebleRange
    );

    const waveform = Array.from(
      {length: 128},
      (_, index) => {
        const sampleIndex = Math.floor(
          (index / 128) * fftSize
        );

        return segment[sampleIndex] ?? 0;
      }
    );

    frames.push({
      amplitude: Math.max(
        0,
        Math.min(1, rms * 3)
      ),
      bass: bands.bass,
      mid: bands.mid,
      treble: bands.treble,
      frequencies: extractFrequencyBins(
        fft.magnitudes,
        64
      ),
      waveform,
      rms,
      beat: false,
      beatStrength: 0,
    });
  }

  const beatResults = detectBeats(
    frames.map((frame) => frame.bass),
    {
      sensitivity: config.beatSensitivity,
      cooldownFrames: config.beatCooldownFrames,
    }
  );

  const beatFrames: number[] = [];

  frames.forEach((frame, index) => {
    const beatResult = beatResults[index];

    frame.beat = beatResult.beat;
    frame.beatStrength = beatResult.strength;

    if (beatResult.beat) {
      beatFrames.push(index);
    }
  });

  return {
    fps,
    frames,
    sampleRate,
    durationSeconds: samples.length / sampleRate,
    totalBeats: beatFrames.length,
    beatFrames,
  };
};
