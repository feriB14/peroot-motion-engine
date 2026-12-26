import { decodeWav } from "../../utils/audio/WavDecoder";

import {
  exportAudioSpectrum,
  mixAudioChannels,
  type SpectrumAnalysisConfig,
  type SpectrumAnalysisResult,
} from "./AudioSpectrumExporter";

export type AudioSpectrumPipelineConfig = Omit<
  SpectrumAnalysisConfig,
  "sampleRate"
>;

export type AudioSpectrumPipelineResult =
  SpectrumAnalysisResult & {
    channels: number;
    durationSeconds: number;
    bitsPerSample: number;
  };

export const analyzeWavBuffer = (
  buffer: ArrayBuffer,
  config: AudioSpectrumPipelineConfig
): AudioSpectrumPipelineResult => {
  const decoded = decodeWav(buffer);

  const monoSamples = mixAudioChannels(decoded.samples);

  const spectrum = exportAudioSpectrum(
    monoSamples,
    {
      ...config,
      sampleRate: decoded.sampleRate,
    }
  );

  return {
    ...spectrum,
    channels: decoded.channels,
    durationSeconds: decoded.durationSeconds,
    bitsPerSample: decoded.bitsPerSample,
  };
};
