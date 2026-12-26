import React from "react";

export type AudioVisualizerType =
  | "bars"
  | "waveform"
  | "circular"
  | "spectrum";

export type AudioAnalysisFrame = {
  amplitude: number;
  bass: number;
  mid: number;
  treble: number;
  frequencies: number[];
  waveform: number[];
};

export type AudioAnalysisData = {
  fps: number;
  frames: AudioAnalysisFrame[];
};

export type AudioVisualizerConfig = {
  type: AudioVisualizerType;
  data: AudioAnalysisData;
  startFrame?: number;
  color?: string;
  secondaryColor?: string;
  backgroundColor?: string;
  width?: number;
  height?: number;
  barCount?: number;
  sensitivity?: number;
  smoothing?: number;
  radius?: number;
  strokeWidth?: number;
  opacity?: number;
};

export type AudioVisualizerProps = AudioVisualizerConfig & {
  style?: React.CSSProperties;
};
