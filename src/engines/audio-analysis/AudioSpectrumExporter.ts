export type SpectrumAnalysisConfig = {
  sampleRate: number;
  fps: number;
  fftSize?: number;
  barCount?: number;
  minFrequency?: number;
  maxFrequency?: number;
  minDecibels?: number;
  maxDecibels?: number;
};

export type SpectrumAnalysisResult = {
  sampleRate: number;
  fps: number;
  fftSize: number;
  frameCount: number;
  spectrumFrames: number[][];
};

const isPowerOfTwo = (value: number): boolean =>
  value > 0 && (value & (value - 1)) === 0;

const fft = (
  real: Float64Array,
  imag: Float64Array
): void => {
  const n = real.length;

  let j = 0;

  for (let i = 1; i < n; i++) {
    let bit = n >> 1;

    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }

    j ^= bit;

    if (i < j) {
      [real[i], real[j]] = [real[j], real[i]];
      [imag[i], imag[j]] = [imag[j], imag[i]];
    }
  }

  for (let size = 2; size <= n; size *= 2) {
    const half = size / 2;
    const angle = (-2 * Math.PI) / size;

    for (let start = 0; start < n; start += size) {
      for (let k = 0; k < half; k++) {
        const phase = angle * k;
        const wr = Math.cos(phase);
        const wi = Math.sin(phase);

        const even = start + k;
        const odd = even + half;

        const tr = wr * real[odd] - wi * imag[odd];
        const ti = wr * imag[odd] + wi * real[odd];

        real[odd] = real[even] - tr;
        imag[odd] = imag[even] - ti;

        real[even] += tr;
        imag[even] += ti;
      }
    }
  }
};

const analyzeWindow = (
  samples: Float32Array,
  offset: number,
  fftSize: number,
  sampleRate: number,
  barCount: number,
  minFrequency: number,
  maxFrequency: number,
  minDecibels: number,
  maxDecibels: number
): number[] => {
  const real = new Float64Array(fftSize);
  const imag = new Float64Array(fftSize);

  for (let i = 0; i < fftSize; i++) {
    const sample = samples[offset + i] ?? 0;

    const window =
      0.5 - 0.5 * Math.cos(
        (2 * Math.PI * i) / (fftSize - 1)
      );

    real[i] = sample * window;
  }

  fft(real, imag);

  const nyquist = sampleRate / 2;
  const safeMax = Math.min(maxFrequency, nyquist);
  const safeMin = Math.max(1, minFrequency);

  const result: number[] = [];

  for (let bar = 0; bar < barCount; bar++) {
    const lowFrequency =
      safeMin * Math.pow(safeMax / safeMin, bar / barCount);

    const highFrequency =
      safeMin * Math.pow(safeMax / safeMin, (bar + 1) / barCount);

    const lowBin = Math.max(
      1,
      Math.floor((lowFrequency * fftSize) / sampleRate)
    );

    const highBin = Math.min(
      fftSize / 2,
      Math.max(
        lowBin + 1,
        Math.ceil((highFrequency * fftSize) / sampleRate)
      )
    );

    let total = 0;
    let count = 0;

    for (let bin = lowBin; bin < highBin; bin++) {
      const magnitude =
        Math.sqrt(real[bin] ** 2 + imag[bin] ** 2) /
        fftSize;

      total += magnitude;
      count++;
    }

    const magnitude = count > 0 ? total / count : 0;
    const decibels = 20 * Math.log10(Math.max(magnitude, 0.000001));

    const normalized =
      (decibels - minDecibels) /
      (maxDecibels - minDecibels);

    result.push(
      Math.max(0, Math.min(1, normalized))
    );
  }

  return result;
};

export const mixAudioChannels = (
  channels: Float32Array[]
): Float32Array => {
  if (channels.length === 0) {
    return new Float32Array(0);
  }

  const length = Math.min(
    ...channels.map((channel) => channel.length)
  );

  const output = new Float32Array(length);

  for (const channel of channels) {
    for (let i = 0; i < length; i++) {
      output[i] += channel[i] / channels.length;
    }
  }

  return output;
};

export const exportAudioSpectrum = (
  samples: Float32Array,
  config: SpectrumAnalysisConfig
): SpectrumAnalysisResult => {
  const fftSize = config.fftSize ?? 1024;
  const barCount = config.barCount ?? 64;

  if (!isPowerOfTwo(fftSize) || fftSize < 32) {
    throw new Error("fftSize harus berupa pangkat dua minimal 32.");
  }

  if (config.sampleRate <= 0 || config.fps <= 0) {
    throw new Error("sampleRate dan fps harus lebih besar dari nol.");
  }

  if (barCount < 1 || barCount > 256) {
    throw new Error("barCount harus berada pada rentang 1–256.");
  }

  const minDecibels = config.minDecibels ?? -80;
  const maxDecibels = config.maxDecibels ?? -10;

  if (maxDecibels <= minDecibels) {
    throw new Error("maxDecibels harus lebih besar dari minDecibels.");
  }

  const frameCount = Math.ceil(
    (samples.length / config.sampleRate) * config.fps
  );

  const spectrumFrames: number[][] = [];

  for (let frame = 0; frame < frameCount; frame++) {
    const centerSample = Math.floor(
      (frame * config.sampleRate) / config.fps
    );

    const offset = Math.max(
      0,
      Math.min(
        samples.length - fftSize,
        centerSample - Math.floor(fftSize / 2)
      )
    );

    spectrumFrames.push(
      analyzeWindow(
        samples,
        offset,
        fftSize,
        config.sampleRate,
        barCount,
        config.minFrequency ?? 30,
        config.maxFrequency ?? 16000,
        minDecibels,
        maxDecibels
      )
    );
  }

  return {
    sampleRate: config.sampleRate,
    fps: config.fps,
    fftSize,
    frameCount,
    spectrumFrames,
  };
};
