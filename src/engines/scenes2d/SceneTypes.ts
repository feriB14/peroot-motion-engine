import type {
  CharacterExpression,
  CharacterPose,
} from "../characters/CharacterTypes";

export type CameraType =
  | "wide"
  | "medium"
  | "close-up";

export type SceneTransition =
  | "fade"
  | "slide"
  | "zoom"
  | "cut";

export interface SceneCharacter {
  characterId: string;
  expression?: CharacterExpression;
  pose?: CharacterPose;
  x: number;
  y: number;
  scale?: number;
}

export interface SceneObject {
  assetId: string;
  x: number;
  y: number;
  scale?: number;
}

export interface SceneInput {
  id: string;
  title: string;
  narration: string;
  duration: number;
  background: string;
  camera?: CameraType;
  transition?: SceneTransition;
  characters?: SceneCharacter[];
  objects?: SceneObject[];
}

export interface ScenePlan extends SceneInput {
  startFrame: number;
  endFrame: number;
  durationFrames: number;
  resolved: {
    background: string;
    characters: SceneCharacter[];
    objects: SceneObject[];
  };
}

export interface SceneGeneratorConfig {
  fps?: number;
  defaultDuration?: number;
  strict?: boolean;
}

export interface SceneGenerationResult {
  scenes: ScenePlan[];
  totalFrames: number;
  totalDuration: number;
  errors: string[];
  warnings: string[];
}
