import {AudioVisualizerConfig} from "./AudioVisualizerTypes";

export const AudioVisualizerPresets: Record<
  string,
  Partial<AudioVisualizerConfig>
> = {
  documentaryBars: {
    type: "bars",
    color: "#00D9FF",
    secondaryColor: "#1265A8",
    barCount: 48,
    sensitivity: 1.4,
    smoothing: 0.35,
    backgroundColor: "transparent",
  },

  futuristicSpectrum: {
    type: "spectrum",
    color: "#00E5FF",
    secondaryColor: "#8A2EFF",
    barCount: 64,
    sensitivity: 1.6,
    smoothing: 0.25,
  },

  cinematicWave: {
    type: "waveform",
    color: "#00D9FF",
    strokeWidth: 4,
    sensitivity: 1,
  },

  circularPulse: {
    type: "circular",
    color: "#00D9FF",
    secondaryColor: "#8A2EFF",
    radius: 100,
    strokeWidth: 4,
    sensitivity: 1.5,
    barCount: 64,
  },
};
