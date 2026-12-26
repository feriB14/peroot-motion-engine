import type { VideoProject } from "../VideoTypes";

import type {
  AudioExportConfig,
  AudioExportPlan,
} from "./AudioExportTypes";

import { validateAudioExport } from "./AudioExportValidator";
import { buildAudioExportTracks } from "./AudioExportPlanner";
import { createAudioExportManifest } from "./AudioExportManifest";
import { createAudioMixingGraph } from "./AudioMixingGraph";
import {
  buildFFmpegFilterGraph,
  buildFFmpegInputArguments,
} from "./FFmpegFilterBuilder";

const getEncoderArguments = (
  config: AudioExportConfig,
  durationSeconds: number
): string[] => {
  const args = [
    "-y",
    "-hide_banner",
    "-loglevel",
    "error",
    "-t",
    durationSeconds.toFixed(3),
    "-ar",
    String(config.sampleRate),
    "-ac",
    String(config.channels),
  ];

  if (config.format === "mp3") {
    args.push(
      "-c:a", "libmp3lame",
      "-b:a", `${config.bitrate ?? 192}k`
    );
  } else if (config.format === "aac") {
    args.push(
      "-c:a", "aac",
      "-b:a", `${config.bitrate ?? 192}k`
    );
  } else if (config.format === "flac") {
    args.push(
      "-c:a", "flac",
      "-sample_fmt",
      config.bitDepth === 24 ? "s32" : "s16"
    );
  } else {
    const codec =
      config.bitDepth === 24
        ? "pcm_s24le"
        : config.bitDepth === 32
          ? "pcm_f32le"
          : "pcm_s16le";

    args.push("-c:a", codec);
  }

  if (config.normalize) {
    args.push(
      "-af",
      "loudnorm=I=-16:TP=-1.5:LRA=11"
    );
  }

  args.push(config.outputPath);

  return args;
};

export const createAudioExportPlan = (
  project: VideoProject,
  config: AudioExportConfig
): AudioExportPlan => {
  const tracks = buildAudioExportTracks(project, config);

  const validation = validateAudioExport(
    config,
    tracks,
    project.fps
  );

  if (tracks.length === 0) {
    validation.valid = false;
    validation.errors.push(
      "Tidak ada track audio yang dapat dicampur."
    );
  }

  const manifest = createAudioExportManifest(
    project,
    config,
    tracks
  );

  const graph = createAudioMixingGraph(
    tracks,
    project.fps,
    manifest.totalFrames,
    config.sampleRate,
    config.channels
  );

  const filterGraph = buildFFmpegFilterGraph(graph);

  const argumentsList = validation.valid
    ? [
        ...buildFFmpegInputArguments(graph),
        "-filter_complex",
        filterGraph,
        "-map",
        "[audio_out]",
        ...getEncoderArguments(
          config,
          manifest.durationSeconds
        ),
      ]
    : [];

  return {
    manifest,
    validation,
    encoder: "ffmpeg",
    arguments: argumentsList,
    outputPath: config.outputPath,
  };
};
