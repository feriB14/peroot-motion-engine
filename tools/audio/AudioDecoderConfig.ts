import type { AudioDecoderConfig } from "./AudioDecoderTypes";

export const AUDIO_DECODER_PRESETS: Record<
  string,
  AudioDecoderConfig
> = {
  standard: {
    sampleRate: 44100,
    channels: 1,
    codec: "pcm_s16le",
  },

  highQuality: {
    sampleRate: 48000,
    channels: 1,
    codec: "pcm_s16le",
  },

  stereo: {
    sampleRate: 44100,
    channels: 2,
    codec: "pcm_s16le",
  },
};

export const DEFAULT_AUDIO_DECODER_CONFIG =
  AUDIO_DECODER_PRESETS.standard;
