export type FFTResult = {
  real: number[];
  imaginary: number[];
  magnitudes: number[];
};

export const isPowerOfTwo = (value: number): boolean => {
  return value > 0 && (value & (value - 1)) === 0;
};

export const getNextPowerOfTwo = (
  value: number
): number => {
  let result = 1;

  while (result < value) {
    result *= 2;
  }

  return result;
};

export const createHannWindow = (
  size: number
): number[] => {
  if (size <= 1) return [1];

  return Array.from({length: size}, (_, index) => {
    return 0.5 * (
      1 - Math.cos((2 * Math.PI * index) / (size - 1))
    );
  });
};

export const applyWindow = (
  samples: number[],
  window: number[]
): number[] => {
  return samples.map(
    (sample, index) => sample * (window[index] ?? 0)
  );
};

export const performFFT = (
  input: number[]
): FFTResult => {
  const size = input.length;

  if (!isPowerOfTwo(size)) {
    throw new Error("FFT size harus berupa pangkat dua.");
  }

  const real = input.slice();
  const imaginary = new Array(size).fill(0);

  let j = 0;

  for (let i = 1; i < size; i++) {
    let bit = size >> 1;

    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }

    j ^= bit;

    if (i < j) {
      [real[i], real[j]] = [real[j], real[i]];
    }
  }

  for (let length = 2; length <= size; length *= 2) {
    const angle = -2 * Math.PI / length;
    const stepReal = Math.cos(angle);
    const stepImaginary = Math.sin(angle);

    for (
      let start = 0;
      start < size;
      start += length
    ) {
      let twiddleReal = 1;
      let twiddleImaginary = 0;

      const half = length / 2;

      for (let k = 0; k < half; k++) {
        const even = start + k;
        const odd = even + half;

        const oddReal =
          real[odd] * twiddleReal -
          imaginary[odd] * twiddleImaginary;

        const oddImaginary =
          real[odd] * twiddleImaginary +
          imaginary[odd] * twiddleReal;

        const evenReal = real[even];
        const evenImaginary = imaginary[even];

        real[even] = evenReal + oddReal;
        imaginary[even] = evenImaginary + oddImaginary;

        real[odd] = evenReal - oddReal;
        imaginary[odd] = evenImaginary - oddImaginary;

        const nextReal =
          twiddleReal * stepReal -
          twiddleImaginary * stepImaginary;

        const nextImaginary =
          twiddleReal * stepImaginary +
          twiddleImaginary * stepReal;

        twiddleReal = nextReal;
        twiddleImaginary = nextImaginary;
      }
    }
  }

  const magnitudes = real.map((value, index) => {
    return Math.sqrt(
      value * value +
      imaginary[index] * imaginary[index]
    ) / size;
  });

  return {
    real,
    imaginary,
    magnitudes,
  };
};

export const calculateRMS = (
  samples: number[]
): number => {
  if (samples.length === 0) return 0;

  const sum = samples.reduce(
    (total, sample) => total + sample * sample,
    0
  );

  return Math.sqrt(sum / samples.length);
};
