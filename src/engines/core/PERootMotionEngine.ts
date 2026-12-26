import { renderProgressDashboard } from "../render-progress";
import { RenderEngine } from "../rendering/RenderEngine";
import { RenderOrchestrator } from "../rendering/RenderOrchestrator";
import { RemotionBundleManager } from "../rendering/RemotionBundleManager";
import { createDefaultAdapters } from "../integration/adapters";
import { projectEventBus } from "../events";

import {
  renderProgressMonitor,
} from "../render-progress";

import type {
  RenderProgressEntry,
  RenderProgressListener,
} from "../render-progress";

import type {
  ProjectPipelineInput,
  ProjectPipelineResult,
} from "../integration/IntegrationTypes";

import type {
  RemotionBundleOptions,
  RemotionBundleResult,
} from "../rendering/RemotionBundleManager";

import type {
  RenderJob,
  RenderResult,
} from "../rendering/RenderTypes";

import type {
  ProjectEventListener,
  ProjectEventName,
} from "../events";

export class PERootMotionEngine {
  private orchestrator: RenderOrchestrator;

  constructor() {
    this.orchestrator = new RenderOrchestrator(
      createDefaultAdapters(),
      new RenderEngine(),
      new RemotionBundleManager()
    );
  }

  async initialize(
    options: RemotionBundleOptions = {}
  ): Promise<RemotionBundleResult> {
    await projectEventBus.emit("bundle:started");

    try {
      const result = await this.orchestrator.prepareBundle(options);

      await projectEventBus.emit("bundle:completed", {
        message: "Bundle berhasil disiapkan.",
        data: { serveUrl: result.serveUrl },
      });

      return result;
    } catch (error) {
      await projectEventBus.emit("system:error", {
        message: error instanceof Error ? error.message : String(error),
      });

      throw error;
    }
  }

  async submit(
    input: Omit<ProjectPipelineInput, "serveUrl">,
    options: RemotionBundleOptions = {}
  ): Promise<ProjectPipelineResult> {
    await projectEventBus.emit("project:submitted", {
      projectId: input.project.id,
    });

    try {
      const result = await this.orchestrator.submitWithBundle(input, options);

      renderProgressMonitor.enqueue(result.renderJob.id, result.projectId);

      await projectEventBus.emit("render:queued", {
        projectId: result.projectId,
        jobId: result.renderJob.id,
      });

      return result;
    } catch (error) {
      await projectEventBus.emit("system:error", {
        projectId: input.project.id,
        message: error instanceof Error ? error.message : String(error),
      });

      throw error;
    }
  }

  async submitWithServeUrl(
    input: ProjectPipelineInput
  ): Promise<ProjectPipelineResult> {
    await projectEventBus.emit("project:submitted", {
      projectId: input.project.id,
    });

    const result = await this.orchestrator.submit(input);

      renderProgressMonitor.enqueue(result.renderJob.id, result.projectId);

    await projectEventBus.emit("render:queued", {
      projectId: result.projectId,
      jobId: result.renderJob.id,
    });

    return result;
  }

  async renderNext(): Promise<RenderResult | null> {
    const result = await this.orchestrator.renderNext();

    if (result) {
      await projectEventBus.emit(
        result.status === "completed"
          ? "render:completed"
          : result.status === "cancelled"
            ? "render:cancelled"
            : "render:failed",
        {
          jobId: result.jobId,
          message: result.error,
          data: { status: result.status },
        }
      );
    }

    return result;
  }

  async renderAll(): Promise<RenderResult[]> {
    const results: RenderResult[] = [];

    while (true) {
      const result = await this.renderNext();

      if (!result) break;

      results.push(result);
    }

    return results;
  }

  cancel(jobId: string): boolean {
    const cancelled = this.orchestrator.cancel(jobId);

    if (cancelled) {
      void projectEventBus.emit("render:cancelled", { jobId });
    }

    return cancelled;
  }

  getJob(jobId: string): RenderJob | undefined {
    return this.orchestrator.getJob(jobId);
  }

  getJobs(): RenderJob[] {
    return this.orchestrator.getJobs();
  }

  getReport(jobId: string) {
    return this.orchestrator.getReport(jobId);
  }

  getPendingCount(): number {
    return this.orchestrator.getPendingProjectCount();
  }

  getRenderProgress(jobId: string): RenderProgressEntry | null {
    return renderProgressMonitor.get(jobId);
  }

  getAllRenderProgress(): RenderProgressEntry[] {
    return renderProgressMonitor.getAll();
  }

  getActiveRenderProgress(): RenderProgressEntry[] {
    return renderProgressMonitor.getActive();
  }

  getRenderDashboard() {
    return renderProgressDashboard.build(
      renderProgressMonitor.getAll()
    );
  }

  onRenderProgress(
    listener: RenderProgressListener
  ): () => void {
    return renderProgressMonitor.subscribe(listener);
  }

  on(
    event: ProjectEventName,
    listener: ProjectEventListener
  ): () => void {
    return projectEventBus.on(event, listener);
  }

  getEvents() {
    return projectEventBus.getHistory();
  }

  getOrchestrator(): RenderOrchestrator {
    return this.orchestrator;
  }
}

export function createPERootMotionEngine(): PERootMotionEngine {
  return new PERootMotionEngine();
}
