import type {
  VideoProject,
  VideoElement,
  CameraConfig,
} from "../VideoTypes";
import type { TransitionType } from "../TransitionTypes";

export type CompositionLayer = {
  id: string;
  sceneId: string;
  element: VideoElement;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  zIndex: number;
};

export type CompositionScene = {
  id: string;
  name: string;
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  background: string;
  layers: CompositionLayer[];
  camera?: CameraConfig;
};

export type CompositionTransition = {
  fromSceneId: string;
  toSceneId: string;
  type?: TransitionType;
  startFrame: number;
  durationFrames: number;
};

export type VideoComposition = {
  id: string;
  title: string;
  width: number;
  height: number;
  fps: number;
  durationFrames: number;
  durationSeconds: number;
  scenes: CompositionScene[];
  transitions: CompositionTransition[];
  sourceProject: VideoProject;
};

export type CompositionValidation = {
  valid: boolean;
  errors: string[];
  warnings: string[];
};

export type CompositionPlan = {
  composition: VideoComposition;
  validation: CompositionValidation;
  generatedAt: number;
};
