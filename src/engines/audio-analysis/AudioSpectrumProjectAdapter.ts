import type { VideoProject } from "../VideoTypes";
import type { ProjectAudioVisualizerConfig } from "../ProjectAudioVisualizer";
import type { AudioSpectrumPipelineResult } from "./AudioSpectrumPipeline";

export type AudioSpectrumAttachOptions = {
  startFrame?: number;
  type?: ProjectAudioVisualizerConfig["type"];
  color?: string;
  secondaryColor?: string;
  barCount?: number;
  width?: number;
  height?: number;
  position?: ProjectAudioVisualizerConfig["position"];
  sensitivity?: number;
  opacity?: number;
};

export const attachAudioSpectrum = (
  project: VideoProject,
  result: AudioSpectrumPipelineResult,
  options: AudioSpectrumAttachOptions = {}
): VideoProject => {
  if (result.fps !== project.fps) {
    throw new Error(
      `FPS spectrum (${result.fps}) tidak cocok dengan FPS proyek (${project.fps}).`
    );
  }

  if (
    !Array.isArray(result.spectrumFrames) ||
    result.spectrumFrames.length === 0
  ) {
    throw new Error("Data spectrum audio kosong.");
  }

  const startFrame = Math.max(
    0,
    Math.floor(options.startFrame ?? 0)
  );

  const visualizer: ProjectAudioVisualizerConfig = {
    ...project.visualizer,
    enabled: true,
    type: options.type ?? project.visualizer?.type ?? "bars",
    color: options.color ?? project.visualizer?.color,
    secondaryColor:
      options.secondaryColor ?? project.visualizer?.secondaryColor,
    barCount: options.barCount ?? result.spectrumFrames[0].length,
    width: options.width ?? project.visualizer?.width,
    height: options.height ?? project.visualizer?.height,
    position: options.position ?? project.visualizer?.position,
    sensitivity: options.sensitivity ?? project.visualizer?.sensitivity ?? 1,
    opacity: options.opacity ?? project.visualizer?.opacity,
    startFrame,
    endFrame: startFrame + result.frameCount - 1,
    spectrumFrames: result.spectrumFrames,
  };

  return {
    ...project,
    visualizer,
  };
};

export const removeAudioSpectrum = (
  project: VideoProject
): VideoProject => {
  if (!project.visualizer) {
    return project;
  }

  const visualizer = { ...project.visualizer };

  Reflect.deleteProperty(visualizer, "spectrumFrames");
  Reflect.deleteProperty(visualizer, "startFrame");
  Reflect.deleteProperty(visualizer, "endFrame");

  return {
    ...project,
    visualizer: {
      ...visualizer,
      enabled: false,
    },
  };
};
