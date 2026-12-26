export type VideoPreset = {
  width: number;
  height: number;
  fps: number;
};

export const VIDEO_PRESETS: Record<
  string,
  VideoPreset
> = {
  fullHD: {
    width: 1920,
    height: 1080,
    fps: 30,
  },

  landscapeHD: {
    width: 1280,
    height: 720,
    fps: 30,
  },

  portrait: {
    width: 1080,
    height: 1920,
    fps: 30,
  },

  square: {
    width: 1080,
    height: 1080,
    fps: 30,
  },

  cinematic: {
    width: 1920,
    height: 1080,
    fps: 24,
  },
};
