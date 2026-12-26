import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { decodeAudioFile } from "./FFmpegAudioDecoder";
import { DEFAULT_AUDIO_DECODER_CONFIG } from "./AudioDecoderConfig";

import type { AudioDecoderConfig, DecodedAudio } from "./AudioDecoderTypes";

export type AudioPipelineOptions = {
  inputFile: string;
  outputFile: string;
  config?: AudioDecoderConfig;
  ffmpegPath?: string;
  analyze: (audio: DecodedAudio) => unknown | Promise<unknown>;
};

export async function runAudioAnalysisPipeline(
  options: AudioPipelineOptions
) {
  const {
    inputFile,
    outputFile,
    config = DEFAULT_AUDIO_DECODER_CONFIG,
    ffmpegPath,
    analyze,
  } = options;

  const decodedAudio = await decodeAudioFile({
    inputFile,
    config,
    ffmpegPath,
  });

  const analysis = await analyze(decodedAudio);

  const result = {
    metadata: {
      inputFile,
      sampleRate: decodedAudio.sampleRate,
      channels: decodedAudio.channels,
      durationSeconds: decodedAudio.durationSeconds,
      totalSamples: decodedAudio.totalSamples,
      analyzedAt: new Date().toISOString(),
    },
    analysis,
  };

  await mkdir(dirname(outputFile), {
    recursive: true,
  });

  await writeFile(
    outputFile,
    JSON.stringify(result, null, 2),
    "utf8"
  );

  return {
    success: true,
    outputFile,
    metadata: result.metadata,
  };
}
