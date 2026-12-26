export type AudioTrackType =
  | "music"
  | "soundEffect"
  | "ambience";

export type AudioTrack = {
  id: string;
  src: string;
  type: AudioTrackType;
  startFrame: number;
  durationFrames: number;
  volume?: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  loop?: boolean;
  playbackRate?: number;
  muted?: boolean;
};

export type AudioMixerConfig = {
  tracks: AudioTrack[];
  masterVolume?: number;
  musicVolume?: number;
  soundEffectVolume?: number;
  ambienceVolume?: number;
  enabled?: boolean;
};

export type AudioMixerProps = AudioMixerConfig;
