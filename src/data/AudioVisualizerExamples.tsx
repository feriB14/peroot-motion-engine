import React from "react";

import {
  AudioVisualizerEngine,
} from "../engines/audio-visualizer/AudioVisualizerEngine";

import {
  AudioVisualizerPresets,
} from "../engines/audio-visualizer/AudioVisualizerPresets";

import {
  AudioAnalysisData,
} from "../engines/audio-visualizer/AudioVisualizerTypes";

export const createDemoAudioData = (
  frameCount = 180,
  fps = 30
): AudioAnalysisData => {
  const frames = Array.from(
    {length: frameCount},
    (_, frameIndex) => {
      const time = frameIndex / fps;

      const amplitude =
        0.35 +
        Math.abs(Math.sin(time * 3.2)) * 0.55;

      const bass =
        0.2 +
        Math.abs(Math.sin(time * 2.1)) * 0.75;

      const mid =
        0.15 +
        Math.abs(Math.sin(time * 4.3)) * 0.7;

      const treble =
        0.1 +
        Math.abs(Math.sin(time * 6.5)) * 0.8;

      const frequencies = Array.from(
        {length: 64},
        (_, index) => {
          const wave =
            Math.sin(time * 5 + index * 0.25);

          const variation =
            Math.sin(time * 2.5 + index * 0.12);

          return Math.max(
            0,
            Math.min(
              1,
              0.15 +
              Math.abs(wave) * 0.45 +
              Math.abs(variation) * 0.35
            )
          );
        }
      );

      const waveform = Array.from(
        {length: 128},
        (_, index) => {
          const position = index / 128;

          return (
            Math.sin(position * Math.PI * 12 + time * 8) *
            amplitude
          );
        }
      );

      return {
        amplitude,
        bass,
        mid,
        treble,
        frequencies,
        waveform,
      };
    }
  );

  return {
    fps,
    frames,
  };
};

const demoAudioData = createDemoAudioData();

export const AudioBarsExample: React.FC = () => (
  <AudioVisualizerEngine
    {...AudioVisualizerPresets.documentaryBars}
    data={demoAudioData}
    type="bars"
    width={1280}
    height={400}
  />
);

export const AudioWaveExample: React.FC = () => (
  <AudioVisualizerEngine
    {...AudioVisualizerPresets.cinematicWave}
    data={demoAudioData}
    type="waveform"
    width={1280}
    height={400}
  />
);

export const AudioCircularExample: React.FC = () => (
  <AudioVisualizerEngine
    {...AudioVisualizerPresets.circularPulse}
    data={demoAudioData}
    type="circular"
    width={720}
    height={720}
  />
);

export const AudioSpectrumExample: React.FC = () => (
  <AudioVisualizerEngine
    {...AudioVisualizerPresets.futuristicSpectrum}
    data={demoAudioData}
    type="spectrum"
    width={1280}
    height={500}
  />
);
