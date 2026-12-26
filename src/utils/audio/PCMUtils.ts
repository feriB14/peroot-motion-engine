export const normalizePCM16 = (
  samples: number[]
): number[] => {
  return samples.map((sample) => {
    return Math.max(
      -1,
      Math.min(1, sample / 32768)
    );
  });
};

export const downmixInterleavedPCM = (
  samples: number[],
  channels: number
): number[] => {
  if (channels < 1 || !Number.isInteger(channels)) {
    throw new Error("Jumlah channel tidak valid.");
  }

  if (channels === 1) {
    return [...samples];
  }

  const frameCount = Math.floor(
    samples.length / channels
  );

  const mono: number[] = [];

  for (let frame = 0; frame < frameCount; frame++) {
    let sum = 0;

    for (let channel = 0; channel < channels; channel++) {
      sum += samples[frame * channels + channel];
    }

    mono.push(sum / channels);
  }

  return mono;
};

export const getPCM16FromBuffer = (
  buffer: ArrayBuffer
): number[] => {
  const view = new DataView(buffer);
  const samples: number[] = [];

  for (let offset = 0; offset + 1 < view.byteLength; offset += 2) {
    samples.push(view.getInt16(offset, true));
  }

  return normalizePCM16(samples);
};

export const validatePCMData = (
  samples: number[],
  sampleRate: number
): void => {
  if (samples.length === 0) {
    throw new Error("PCM tidak memiliki sampel.");
  }

  if (!Number.isFinite(sampleRate) || sampleRate <= 0) {
    throw new Error("Sample rate tidak valid.");
  }

  for (const sample of samples) {
    if (!Number.isFinite(sample)) {
      throw new Error("PCM berisi nilai tidak valid.");
    }
  }
};
