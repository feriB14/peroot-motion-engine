import {
  AnalyzedAudioData,
  AnalyzedAudioFrame,
} from "./AudioAnalysisTypes";

export const getAudioAnalysisFrame = (
  data: AnalyzedAudioData,
  frame: number
): AnalyzedAudioFrame | undefined => {
  if (data.frames.length === 0) return undefined;

  const index = Math.max(
    0,
    Math.min(
      data.frames.length - 1,
      Math.floor(frame)
    )
  );

  return data.frames[index];
};

export const getBeatsInRange = (
  data: AnalyzedAudioData,
  startFrame: number,
  endFrame: number
): number[] => {
  return data.beatFrames.filter(
    (frame) => frame >= startFrame && frame <= endFrame
  );
};

export const getNearestBeat = (
  data: AnalyzedAudioData,
  frame: number
): number | null => {
  if (data.beatFrames.length === 0) return null;

  return data.beatFrames.reduce((nearest, current) => {
    return Math.abs(current - frame) <
      Math.abs(nearest - frame)
      ? current
      : nearest;
  });
};

export const serializeAudioAnalysis = (
  data: AnalyzedAudioData
): string => {
  return JSON.stringify(data);
};

export const parseAudioAnalysis = (
  json: string
): AnalyzedAudioData => {
  const parsed = JSON.parse(json) as AnalyzedAudioData;

  if (
    !Array.isArray(parsed.frames) ||
    !Array.isArray(parsed.beatFrames) ||
    !Number.isFinite(parsed.fps) ||
    !Number.isFinite(parsed.sampleRate)
  ) {
    throw new Error("Format data analisis audio tidak valid.");
  }

  return parsed;
};
