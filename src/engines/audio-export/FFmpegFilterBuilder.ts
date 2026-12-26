import type { AudioMixingGraph } from "./AudioMixingGraph";

const buildAtempo = (rate: number): string => {
  let remaining = Math.max(0.01, rate);
  const filters: string[] = [];

  while (remaining > 2) {
    filters.push("atempo=2");
    remaining /= 2;
  }

  while (remaining < 0.5) {
    filters.push("atempo=0.5");
    remaining /= 0.5;
  }

  filters.push(`atempo=${remaining.toFixed(5)}`);
  return filters.join(",");
};

export const buildFFmpegFilterGraph = (
  graph: AudioMixingGraph
): string => {
  if (graph.nodes.length === 0) {
    return "";
  }

  const filters: string[] = [];

  graph.nodes.forEach((node) => {
    const input = `[${node.inputIndex}:a]`;
    const output = `[track_${node.inputIndex}]`;

    const sourceDuration =
      node.durationSeconds * node.playbackRate;

    const delayMs = Math.max(
      0,
      Math.round(node.startSeconds * 1000)
    );

    const chain = [
      `aresample=${graph.sampleRate}`,
      `atrim=duration=${sourceDuration.toFixed(5)}`,
      "asetpts=PTS-STARTPTS",
      buildAtempo(node.playbackRate),
      `volume=${node.volume.toFixed(5)}`,
      `adelay=${delayMs}:all=1`,
      "apad",
      `atrim=duration=${graph.totalDuration.toFixed(5)}`,
      "asetpts=PTS-STARTPTS",
    ];

    filters.push(`${input}${chain.join(",")}${output}`);
  });

  const inputs = graph.nodes
    .map((node) => `[track_${node.inputIndex}]`)
    .join("");

  filters.push(
    `${inputs}amix=inputs=${graph.nodes.length}:duration=longest:normalize=0:dropout_transition=0[${graph.outputLabel}]`
  );

  filters.push(
    `[${graph.outputLabel}]aformat=sample_rates=${graph.sampleRate}:channel_layouts=${graph.channels === 1 ? "mono" : "stereo"}[audio_out]`
  );

  return filters.join(";");
};

export const buildFFmpegInputArguments = (
  graph: AudioMixingGraph
): string[] => {
  const args: string[] = [];

  for (const node of graph.nodes) {
    if (node.loop) {
      args.push("-stream_loop", "-1");
    }

    args.push("-i", node.source);
  }

  return args;
};
