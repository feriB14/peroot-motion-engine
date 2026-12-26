import type { TextAnimation } from "./TextTypes";
import type { TransitionType } from "./TransitionTypes";
import type { AudioConfig } from "./AudioTypes";
import type { AnimationConfig } from "./AnimationTypes";
import type { EffectConfig } from "./EffectsTypes";
import type { SubtitleConfig } from "./subtitle/SubtitleTypes";
import type { NarrationConfig } from "./voice-narration/NarrationTypes";
import type { ProjectAudioMixerConfig } from "./ProjectAudioMixer";
import type { ProjectAudioVisualizerConfig } from "./ProjectAudioVisualizer";
import type { BeatSceneTimingConfig } from "./audio-analysis/BeatDrivenSceneTiming";
import type { BeatTransitionConfig } from "./audio-analysis/BeatTransitionSystem";
import type { BeatVisualConfig } from "./audio-analysis/BeatReactiveEngine";
import type { BeatMotionConfig } from "./audio-analysis/BeatMotionEngine";
import type { AudioDynamicsConfig } from "./audio-analysis/AudioDynamics";
import type { AudioMasteringConfig } from "./audio-analysis/AudioMastering";

export type VideoElementType =
  | "text"
  | "image"
  | "shape";

export type VideoElement = {
  id: string;
  type: VideoElementType;

  x?: number;
  y?: number;
  width?: number;
  height?: number;

  startFrame?: number;
  durationFrames?: number;

  assetId?: string;

  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: number | string;
  color?: string;
  textAlign?: "left" | "center" | "right";
  fill?: string;
  radius?: number;

  animation?: TextAnimation;
  animationDuration?: number;
  motion?: AnimationConfig;

  effects?: EffectConfig[];
};

export type CameraConfig = {
  startFrame?: number;
  durationFrames?: number;

  fromX?: number;
  fromY?: number;
  toX?: number;
  toY?: number;

  fromZoom?: number;
  toZoom?: number;

  fromRotation?: number;
  toRotation?: number;

  shakeIntensity?: number;
  shakeSpeed?: number;
};

export type VideoScene = {
  id: string;
  name: string;
  durationFrames: number;

  background?: string;
  transitionIn?: TransitionType;
  transitionOut?: TransitionType;
  transitionDuration?: number;

  effects?: EffectConfig[];
  camera?: CameraConfig;

  elements: VideoElement[];
};

export type VideoProject = {
  id: string;
  title: string;
  description?: string;

  width: number;
  height: number;
  fps: number;

  scenes: VideoScene[];
  audios?: AudioConfig[];

  audioMixer?: ProjectAudioMixerConfig;
  audioDynamics?: AudioDynamicsConfig;
  audioMastering?: AudioMasteringConfig;
  visualizer?: ProjectAudioVisualizerConfig;

  beatFrames?: number[];
  beatBpm?: number;
  beatSync?: BeatSceneTimingConfig;
  beatTransition?: BeatTransitionConfig;
  beatVisuals?: BeatVisualConfig;
  beatMotion?: BeatMotionConfig;

  narration?: NarrationConfig;
  subtitles?: SubtitleConfig;

  metadata?: Record<string, unknown>;
};
