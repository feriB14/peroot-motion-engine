export const AUDIO_MIXER_PRESETS = {
  documentary: {
    masterVolume: 1,
    musicVolume: 0.22,
    soundEffectVolume: 0.75,
    ambienceVolume: 0.35,
  },

  cinematic: {
    masterVolume: 1,
    musicVolume: 0.35,
    soundEffectVolume: 0.85,
    ambienceVolume: 0.4,
  },

  dramatic: {
    masterVolume: 1,
    musicVolume: 0.3,
    soundEffectVolume: 1,
    ambienceVolume: 0.25,
  },

  minimal: {
    masterVolume: 0.8,
    musicVolume: 0.15,
    soundEffectVolume: 0.5,
    ambienceVolume: 0.2,
  },
};

export type AudioMixerPreset =
  keyof typeof AUDIO_MIXER_PRESETS;
