import type { VideoProject } from "../VideoTypes";
import type {
  RenderJobInput,
  RenderResult,
} from "../rendering/RenderTypes";
import { RenderEngine } from "../rendering/RenderEngine";

import type {
  ProjectPipelineInput,
  ProjectPipelineResult,
  ProjectPipelineAdapters,
} from "./IntegrationTypes";

import { validateProjectForPipeline } from "./ProjectPipelineValidator";
import { ProjectAssetIntegration } from "./ProjectAssetIntegration";
import { ProjectAudioIntegration } from "./ProjectAudioIntegration";
import { ProjectCompositionIntegration } from "./ProjectCompositionIntegration";
import { ProjectAutomationIntegration } from "./ProjectAutomationIntegration";

export class ProjectPipeline {
  private assets: ProjectAssetIntegration;
  private audio: ProjectAudioIntegration;
  private composition: ProjectCompositionIntegration;
  private automation: ProjectAutomationIntegration;

  private projectsByRenderJob = new Map<string, VideoProject>();

  constructor(
    private renderer: RenderEngine,
    adapters: ProjectPipelineAdapters
  ) {
    this.assets = new ProjectAssetIntegration(adapters.assets);
    this.audio = new ProjectAudioIntegration(adapters.audio);
    this.composition = new ProjectCompositionIntegration(
      adapters.composition
    );
    this.automation = new ProjectAutomationIntegration(
      adapters.automation
    );
  }

  async submit(
    input: ProjectPipelineInput
  ): Promise<ProjectPipelineResult> {
    if (!input.serveUrl?.trim()) {
      throw new Error("Remotion serveUrl belum diisi.");
    }

    if (!input.outputLocation?.trim()) {
      throw new Error("Lokasi output render belum diisi.");
    }

    let project = input.project;

    const initialValidation =
      validateProjectForPipeline(project);

    if (!initialValidation.valid) {
      throw new Error(initialValidation.errors.join("\n"));
    }

    project = await this.assets.resolve(project);
    project = await this.audio.prepare(project);

    const finalValidation =
      validateProjectForPipeline(project);

    if (!finalValidation.valid) {
      throw new Error(finalValidation.errors.join("\n"));
    }

    const composition =
      await this.composition.build(project);

    if (!composition.compositionId?.trim()) {
      throw new Error("Composition ID tidak ditemukan.");
    }

    const inputProps: Record<string, unknown> = {
      ...(composition.inputProps ?? {}),
      project,
    };

    await this.automation.beforeRender(project);

    const renderInput: RenderJobInput = {
      serveUrl: input.serveUrl,
      compositionId: composition.compositionId,
      outputLocation: input.outputLocation,
      inputProps,
      profile: input.profile,
    };

    const renderJob = this.renderer.enqueue(renderInput);

    this.projectsByRenderJob.set(renderJob.id, project);

    return {
      projectId: project.id,
      compositionId: composition.compositionId,
      renderJob,
      compositionMetadata: composition.metadata,
    };
  }

  async renderNext(): Promise<RenderResult | null> {
    const result = await this.renderer.runNext();

    if (!result) {
      return null;
    }

    const project =
      this.projectsByRenderJob.get(result.jobId);

    if (!project) {
      throw new Error(
        `Proyek untuk render job ${result.jobId} tidak ditemukan.`
      );
    }

    this.projectsByRenderJob.delete(result.jobId);

    if (result.status === "completed") {
      await this.automation.afterRender(project, result);
    } else {
      await this.automation.onFailure(
        project,
        result.error ?? result.status
      );
    }

    return result;
  }

  cancelRender(jobId: string): boolean {
    const job = this.renderer.getJob(jobId);

    if (!job) {
      return false;
    }

    const wasQueued = job.status === "queued";
    const cancelled = this.renderer.cancel(jobId);

    if (cancelled && wasQueued) {
      this.projectsByRenderJob.delete(jobId);
    }

    return cancelled;
  }

  getPendingProjectCount(): number {
    return this.projectsByRenderJob.size;
  }

  getRenderEngine(): RenderEngine {
    return this.renderer;
  }
}
