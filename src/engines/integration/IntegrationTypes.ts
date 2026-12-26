import type { VideoProject } from "../VideoTypes";
import type { RenderJob, RenderJobInput, RenderResult } from "../rendering/RenderTypes";

export type ProjectValidationResult = {
  valid: boolean;
  errors: string[];
  warnings: string[];
};

export type ProjectAssetAdapter = {
  resolve(project: VideoProject): Promise<VideoProject> | VideoProject;
};

export type ProjectAudioAdapter = {
  prepare(project: VideoProject): Promise<VideoProject> | VideoProject;
};

export type ProjectCompositionResult = {
  compositionId: string;
  inputProps?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
};

export type ProjectCompositionAdapter = {
  build(project: VideoProject): Promise<ProjectCompositionResult> | ProjectCompositionResult;
};

export type ProjectAutomationAdapter = {
  beforeRender?(project: VideoProject): Promise<void> | void;
  afterRender?(
    project: VideoProject,
    result: RenderResult
  ): Promise<void> | void;
  onFailure?(
    project: VideoProject,
    error: string
  ): Promise<void> | void;
};

export type ProjectPipelineInput = {
  project: VideoProject;
  serveUrl: string;
  outputLocation: string;
  profile?: RenderJobInput["profile"];
};

export type ProjectPipelineResult = {
  projectId: string;
  compositionId: string;
  renderJob: RenderJob;
  compositionMetadata?: Record<string, unknown>;
};

export type ProjectPipelineAdapters = {
  assets?: ProjectAssetAdapter;
  audio?: ProjectAudioAdapter;
  composition: ProjectCompositionAdapter;
  automation?: ProjectAutomationAdapter;
};
