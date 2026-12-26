import type { ScenePlan } from "../scenes2d/SceneTypes";

export interface VideoProjectConfig {
  width: number;
  height: number;
  fps: number;
  format: "portrait" | "landscape" | "square";
}

export interface VideoProject {
  id: string;
  title: string;
  theme: string;
  narration: string;
  config: VideoProjectConfig;
  scenes: ScenePlan[];
  totalFrames: number;
  duration: number;
  createdAt: string;
}

export interface ProjectBuildRequest {
  title: string;
  theme: string;
  narration: string;
  targetDuration?: number;
  fps?: number;
  format?: "portrait" | "landscape" | "square";
}

export interface ProjectBuildResult {
  success: boolean;
  project?: VideoProject;
  errors: string[];
  warnings: string[];
}
