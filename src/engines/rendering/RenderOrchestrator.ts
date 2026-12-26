import { RenderEngine } from "./RenderEngine";
import type { RenderJob, RenderResult } from "./RenderTypes";
import { ProjectPipeline } from "../integration/ProjectPipeline";
import type {
  ProjectPipelineAdapters,
  ProjectPipelineInput,
  ProjectPipelineResult,
} from "../integration/IntegrationTypes";
import {
  RemotionBundleManager,
} from "./RemotionBundleManager";
import type {
  RemotionBundleOptions,
  RemotionBundleResult,
} from "./RemotionBundleManager";

export class RenderOrchestrator {
  private renderer: RenderEngine;
  private pipeline: ProjectPipeline;
  private bundleManager: RemotionBundleManager;

  constructor(
    adapters: ProjectPipelineAdapters,
    renderer: RenderEngine = new RenderEngine(),
    bundleManager: RemotionBundleManager = new RemotionBundleManager()
  ) {
    this.renderer = renderer;
    this.pipeline = new ProjectPipeline(this.renderer, adapters);
    this.bundleManager = bundleManager;
  }

  async prepareBundle(
    options: RemotionBundleOptions = {}
  ): Promise<RemotionBundleResult> {
    return this.bundleManager.prepare(options);
  }

  async submit(
    input: ProjectPipelineInput
  ): Promise<ProjectPipelineResult> {
    return this.pipeline.submit(input);
  }

  async submitWithBundle(
    input: Omit<ProjectPipelineInput, "serveUrl">,
    bundleOptions: RemotionBundleOptions = {}
  ): Promise<ProjectPipelineResult> {
    const bundle = await this.bundleManager.prepare(bundleOptions);

    return this.pipeline.submit({
      ...input,
      serveUrl: bundle.serveUrl,
    });
  }

  async renderNext(): Promise<RenderResult | null> {
    return this.pipeline.renderNext();
  }

  async renderAll(): Promise<RenderResult[]> {
    const results: RenderResult[] = [];

    while (true) {
      const result = await this.pipeline.renderNext();
      if (!result) break;
      results.push(result);
    }

    return results;
  }

  cancel(jobId: string): boolean {
    return this.pipeline.cancelRender(jobId);
  }

  getJob(jobId: string): RenderJob | undefined {
    return this.renderer.getJob(jobId);
  }

  getJobs(): RenderJob[] {
    return this.renderer.getJobs();
  }

  getReport(jobId: string) {
    return this.renderer.getReport(jobId);
  }

  getPendingProjectCount(): number {
    return this.pipeline.getPendingProjectCount();
  }

  getBundleManager(): RemotionBundleManager {
    return this.bundleManager;
  }

  getRenderEngine(): RenderEngine {
    return this.renderer;
  }

  getPipeline(): ProjectPipeline {
    return this.pipeline;
  }
}
