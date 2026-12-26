import type { AudioExportTrack } from "./AudioExportTypes";

export type AudioMixNode = {
  id: string;
  inputIndex: number;
  source: string;
  category: AudioExportTrack["category"];
  startSeconds: number;
  durationSeconds: number;
  volume: number;
  playbackRate: number;
  loop: boolean;
};

export type AudioMixingGraph = {
  nodes: AudioMixNode[];
  totalDuration: number;
  outputLabel: string;
  sampleRate: number;
  channels: number;
};

export const createAudioMixingGraph = (
  tracks: AudioExportTrack[],
  fps: number,
  totalFrames: number,
  sampleRate: number,
  channels: number
): AudioMixingGraph => {
  const nodes = tracks.map((track, index) => ({
    id: track.id,
    inputIndex: index,
    source: track.src,
    category: track.category,
    startSeconds: track.startFrame / fps,
    durationSeconds: track.durationFrames / fps,
    volume: track.volume,
    playbackRate: track.playbackRate,
    loop: track.loop,
  }));

  return {
    nodes,
    totalDuration: totalFrames / fps,
    outputLabel: "audio_mix",
    sampleRate,
    channels,
  };
};
