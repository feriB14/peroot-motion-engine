import type { VideoProject } from "../VideoTypes";
import type { AudioBeatResult } from "./AudioBeatDetector";

export const attachBeatAnalysis = (
  project: VideoProject,
  result: AudioBeatResult
): VideoProject => {
  return {
    ...project,
    beatFrames: [...result.beatFrames],
    beatBpm: result.bpm,
  };
};

export const removeBeatAnalysis = (
  project: VideoProject
): VideoProject => {
  const {
    beatFrames: _beatFrames,
    beatBpm: _beatBpm,
    ...remaining
  } = project;
  void _beatFrames;
  void _beatBpm;

  return remaining;
};

export const findNearestBeat = (
  frame: number,
  beatFrames: number[],
  tolerance = 8
): number | null => {
  if (beatFrames.length === 0) return null;

  let nearest = beatFrames[0];
  let distance = Math.abs(frame - nearest);

  for (const beat of beatFrames) {
    const currentDistance = Math.abs(frame - beat);

    if (currentDistance < distance) {
      nearest = beat;
      distance = currentDistance;
    }
  }

  return distance <= tolerance ? nearest : null;
};

export const snapFrameToBeat = (
  frame: number,
  beatFrames: number[],
  tolerance = 8
): number => {
  return findNearestBeat(frame, beatFrames, tolerance) ?? frame;
};

export const getNextBeatFrame = (
  frame: number,
  beatFrames: number[]
): number | null => {
  return beatFrames.find((beat) => beat >= frame) ?? null;
};

export const getPreviousBeatFrame = (
  frame: number,
  beatFrames: number[]
): number | null => {
  for (let i = beatFrames.length - 1; i >= 0; i--) {
    if (beatFrames[i] <= frame) return beatFrames[i];
  }

  return null;
};
