import {
  AudioConfig,
} from "./AudioTypes";

export const createAudioConfig = (
  config: AudioConfig
): AudioConfig => {
  return {
    ...config,
    startFrame: Math.max(
      0,
      Math.floor(config.startFrame ?? 0)
    ),
    volume: Math.max(
      0,
      Math.min(1, config.volume ?? 1)
    ),
    playbackRate: Math.max(
      0.1,
      config.playbackRate ?? 1
    ),
  };
};

export const getAudioEndFrame = (
  audio: AudioConfig
): number | null => {
  if (audio.durationFrames === undefined) {
    return null;
  }

  return (
    (audio.startFrame ?? 0) +
    audio.durationFrames
  );
};

export const sortAudioTimeline = (
  audios: AudioConfig[]
): AudioConfig[] => {
  return [...audios].sort(
    (a, b) =>
      (a.startFrame ?? 0) -
      (b.startFrame ?? 0)
  );
};

export const getAudioByCategory = (
  audios: AudioConfig[],
  category: AudioConfig["category"]
): AudioConfig[] => {
  return audios.filter(
    (audio) => audio.category === category
  );
};
