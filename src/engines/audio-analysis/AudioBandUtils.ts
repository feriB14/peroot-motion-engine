import {
  AudioBandEnergy,
} from "./AudioAnalysisTypes";

export const calculateBandEnergy = (
  magnitudes: number[],
  sampleRate: number,
  fftSize: number,
  bassRange: [number, number] = [20, 250],
  midRange: [number, number] = [250, 4000],
  trebleRange: [number, number] = [4000, 16000]
): AudioBandEnergy => {
  const getBand = (
    range: [number, number]
  ): number => {
    const values: number[] = [];

    for (let i = 1; i < magnitudes.length; i++) {
      const frequency = (i * sampleRate) / fftSize;

      if (
        frequency >= range[0] &&
        frequency < range[1]
      ) {
        values.push(magnitudes[i]);
      }
    }

    if (values.length === 0) return 0;

    const energy = Math.sqrt(
      values.reduce(
        (sum, value) => sum + value * value,
        0
      ) / values.length
    );

    return Math.max(0, Math.min(1, energy * 4));
  };

  const bass = getBand(bassRange);
  const mid = getBand(midRange);
  const treble = getBand(trebleRange);

  return {
    bass,
    mid,
    treble,
    amplitude: Math.max(
      0,
      Math.min(1, (bass + mid + treble) / 3)
    ),
  };
};

export const extractFrequencyBins = (
  magnitudes: number[],
  count = 64
): number[] => {
  const available = Math.max(0, magnitudes.length - 1);

  if (available === 0) {
    return new Array(count).fill(0);
  }

  return Array.from({length: count}, (_, index) => {
    const position = Math.floor(
      (index / count) * available
    ) + 1;

    return Math.max(
      0,
      Math.min(1, (magnitudes[position] ?? 0) * 4)
    );
  });
};
