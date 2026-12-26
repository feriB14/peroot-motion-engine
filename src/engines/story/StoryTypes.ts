import type { SceneInput } from "../scenes2d/SceneTypes";

export interface StoryRequest {
  title: string;
  theme: string;
  narration: string;
  targetDuration?: number;
  fps?: number;
}

export interface StoryResult {
  title: string;
  theme: string;
  narration: string;
  scenes: SceneInput[];
  totalDuration: number;
  errors: string[];
  warnings: string[];
}
