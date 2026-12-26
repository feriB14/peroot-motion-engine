import {
  AudioAnalysisFrame,
  AudioAnalysisData,
} from "../audio-visualizer/AudioVisualizerTypes";

export type PCMData = {
  samples: number[];
  sampleRate: number;
  channels?: number;
};

export type AudioAnalysisConfig = {
  fps: number;
  fftSize?: number;
  hopSize?: number;
  bassRange?: [number, number];
  midRange?: [number, number];
  trebleRange?: [number, number];
  beatSensitivity?: number;
  beatCooldownFrames?: number;
};

export type AnalyzedAudioFrame = AudioAnalysisFrame & {
  rms: number;
  beat: boolean;
  beatStrength: number;
};

export type AnalyzedAudioData = Omit<
  AudioAnalysisData,
  "frames"
> & {
  frames: AnalyzedAudioFrame[];
  sampleRate: number;
  durationSeconds: number;
  totalBeats: number;
  beatFrames: number[];
};

export type AudioBandEnergy = {
  bass: number;
  mid: number;
  treble: number;
  amplitude: number;
};

export type BeatDetectionConfig = {
  sensitivity?: number;
  cooldownFrames?: number;
  historySize?: number;
};
