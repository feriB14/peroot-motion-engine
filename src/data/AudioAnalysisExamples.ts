import {
  analyzePCM,
} from "../engines/audio-analysis/AudioAnalysisEngine";

import {
  PCMData,
} from "../engines/audio-analysis/AudioAnalysisTypes";

export const createDemoPCM = (
  durationSeconds = 3,
  sampleRate = 44100
): PCMData => {
  const samples: number[] = [];
  const totalSamples = Math.floor(
    durationSeconds * sampleRate
  );

  for (let i = 0; i < totalSamples; i++) {
    const time = i / sampleRate;

    const bass = Math.sin(2 * Math.PI * 100 * time);
    const mid = Math.sin(2 * Math.PI * 1000 * time);
    const treble = Math.sin(2 * Math.PI * 6000 * time);

    const beatPulse =
      Math.sin(2 * Math.PI * 2 * time) > 0.8 ? 1 : 0.35;

    samples.push(
      (
        bass * 0.4 +
        mid * 0.25 +
        treble * 0.1
      ) * beatPulse
    );
  }

  return {
    samples,
    sampleRate,
    channels: 1,
  };
};

export const createDemoAudioAnalysis = () => {
  const pcm = createDemoPCM();

  return analyzePCM(pcm, {
    fps: 30,
    fftSize: 2048,
    beatSensitivity: 1.45,
    beatCooldownFrames: 8,
  });
};
