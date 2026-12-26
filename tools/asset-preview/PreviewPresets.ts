import type {PreviewRequest} from "./PreviewTypes";

export const PREVIEW_PRESETS: Record<string, Partial<PreviewRequest>> = {
  small: {
    width: 160,
    height: 90,
  },

  medium: {
    width: 320,
    height: 180,
  },

  large: {
    width: 640,
    height: 360,
  },

  square: {
    width: 256,
    height: 256,
  },

  videoPoster: {
    width: 640,
    height: 360,
    timestampSeconds: 1,
  },

  audioWaveform: {
    width: 800,
    height: 160,
    waveformDurationSeconds: 30,
  },
};
