import {
  AudioAnalysisData,
  AudioAnalysisFrame,
} from "./AudioVisualizerTypes";

export const clampAudioValue = (
  value: number
): number => {
  return Math.max(0, Math.min(1, value));
};

export const getAudioFrame = (
  data: AudioAnalysisData,
  frame: number
): AudioAnalysisFrame => {
  if (data.frames.length === 0) {
    return {
      amplitude: 0,
      bass: 0,
      mid: 0,
      treble: 0,
      frequencies: [],
      waveform: [],
    };
  }

  const index = Math.max(
    0,
    Math.min(data.frames.length - 1, Math.floor(frame))
  );

  return data.frames[index];
};

export const getFrequencyValue = (
  frequencies: number[],
  index: number,
  sensitivity = 1
): number => {
  if (frequencies.length === 0) return 0;

  const value = frequencies[
    Math.max(0, Math.min(frequencies.length - 1, index))
  ] ?? 0;

  return clampAudioValue(value * sensitivity);
};

export const getSmoothedValues = (
  values: number[],
  smoothing = 0.5
): number[] => {
  if (values.length === 0) return [];

  const amount = clampAudioValue(smoothing);
  const result: number[] = [];
  let previous = values[0];

  for (const value of values) {
    const current =
      previous * amount + value * (1 - amount);

    result.push(current);
    previous = current;
  }

  return result;
};

export const createWaveformPath = (
  values: number[],
  width: number,
  height: number
): string => {
  if (values.length === 0) return "";

  const centerY = height / 2;
  const stepX = width / Math.max(1, values.length - 1);

  return values.map((value, index) => {
    const x = index * stepX;
    const y = centerY - value * centerY;

    return `${index === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
};

export const createCircularPoints = (
  values: number[],
  centerX: number,
  centerY: number,
  radius: number,
  sensitivity = 1
): string => {
  if (values.length === 0) return "";

  return values.map((value, index) => {
    const angle =
      (index / values.length) * Math.PI * 2 - Math.PI / 2;

    const distance =
      radius + clampAudioValue(value * sensitivity) * radius * 0.6;

    const x = centerX + Math.cos(angle) * distance;
    const y = centerY + Math.sin(angle) * distance;

    return `${x},${y}`;
  }).join(" ");
};
