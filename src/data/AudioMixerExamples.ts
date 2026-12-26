import type { AudioTrack } from "../engines/audio-mixer/AudioMixerTypes";

export const KELUD_AUDIO_TRACKS: AudioTrack[] = [
  {
    id: "bgm-main",
    src: "/audio/music/documentary.mp3",
    type: "music",
    startFrame: 0,
    durationFrames: 600,
    volume: 0.8,
    fadeInFrames: 60,
    fadeOutFrames: 90,
    loop: true,
  },

  {
    id: "sfx-wind",
    src: "/audio/sfx/wind.mp3",
    type: "ambience",
    startFrame: 0,
    durationFrames: 300,
    volume: 0.5,
    fadeInFrames: 30,
    fadeOutFrames: 45,
    loop: true,
  },

  {
    id: "sfx-impact",
    src: "/audio/sfx/impact.mp3",
    type: "soundEffect",
    startFrame: 360,
    durationFrames: 90,
    volume: 0.9,
    fadeInFrames: 3,
    fadeOutFrames: 20,
  },

  {
    id: "sfx-explosion",
    src: "/audio/sfx/explosion.mp3",
    type: "soundEffect",
    startFrame: 450,
    durationFrames: 120,
    volume: 1,
    fadeInFrames: 2,
    fadeOutFrames: 45,
  },
];
