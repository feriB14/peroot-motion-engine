import React from "react";
import { useCurrentFrame } from "remotion";

import type { AudioConfig, AudioCategory } from "./AudioTypes";
import type { NarrationSegment } from "./voice-narration/NarrationTypes";
import type { AudioDynamicsConfig } from "./audio-analysis/AudioDynamics";
import { AudioEngine } from "./AudioEngine";
import { getNarrationDuckingGain } from "./audio-analysis/AudioDynamics";
import type { AudioMasteringConfig } from "./audio-analysis/AudioMastering";
import { getAudioMasteringGain } from "./audio-analysis/AudioMastering";

export type ProjectAudioMixerConfig = {
  masterVolume?: number;
  musicVolume?: number;
  narrationVolume?: number;
  sfxVolume?: number;
  muted?: boolean;
  soloCategory?: AudioCategory | null;
};

type ProjectAudioMixerProps = {
  tracks?: AudioConfig[];
  config?: ProjectAudioMixerConfig;
  dynamics?: AudioDynamicsConfig;
  narrationSegments?: NarrationSegment[];
  mastering?: AudioMasteringConfig;
  spectrumFrames?: number[][];
};

const clampVolume = (value: number): number =>
  Math.max(0, Math.min(1, value));

const getCategoryVolume = (
  category: AudioCategory,
  config: ProjectAudioMixerConfig
): number => {
  if (category === "music") return config.musicVolume ?? 1;
  if (category === "narration") return config.narrationVolume ?? 1;
  return config.sfxVolume ?? 1;
};

export const getMixedAudioVolume = (
  category: AudioCategory,
  originalVolume: number | undefined,
  config: ProjectAudioMixerConfig = {}
): number => {
  if (config.muted) return 0;

  if (
    config.soloCategory &&
    config.soloCategory !== category
  ) {
    return 0;
  }

  return clampVolume(
    (originalVolume ?? 1) *
    (config.masterVolume ?? 1) *
    getCategoryVolume(category, config)
  );
};

export const ProjectAudioMixer: React.FC<ProjectAudioMixerProps> = ({
  tracks = [],
  config = {},
  dynamics = {},
  narrationSegments = [],
  mastering = {},
  spectrumFrames = [],
}) => {
  const frame = useCurrentFrame();

  const masteringGain = getAudioMasteringGain(
    frame,
    spectrumFrames,
    mastering
  );

  const duckingGain = getNarrationDuckingGain(
    frame,
    narrationSegments,
    dynamics
  );

  return (
    <>
      {tracks.map((track) => {
        const baseVolume = getMixedAudioVolume(
          track.category,
          track.volume,
          config
        );

        const dynamicVolume =
          track.category === "music"
            ? baseVolume * duckingGain * masteringGain
            : baseVolume * masteringGain;

        return (
          <AudioEngine
            key={track.id}
            {...track}
            volume={clampVolume(dynamicVolume)}
          />
        );
      })}
    </>
  );
};
