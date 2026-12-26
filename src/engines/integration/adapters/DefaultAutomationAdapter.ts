import type { VideoProject } from "../../VideoTypes";
import type { ProjectAutomationAdapter } from "../IntegrationTypes";
import type { RenderResult } from "../../rendering/RenderTypes";
import { DiagnosticsEngine } from "../../diagnostics";

export class DefaultAutomationAdapter implements ProjectAutomationAdapter {
  constructor(
    private diagnostics: DiagnosticsEngine = new DiagnosticsEngine()
  ) {}

  beforeRender(project: VideoProject): void {
    this.diagnostics.info(
      "pipeline",
      "before-render",
      "Proyek siap memasuki antrean render.",
      project.id
    );
  }

  afterRender(project: VideoProject, result: RenderResult): void {
    this.diagnostics.info(
      "render",
      "after-render",
      "Render berhasil diselesaikan.",
      project.id,
      result.jobId
    );
  }

  onFailure(project: VideoProject, error: string): void {
    this.diagnostics.error(
      "pipeline",
      "render-failure",
      error,
      project.id
    );
  }

  getDiagnostics(): DiagnosticsEngine {
    return this.diagnostics;
  }
}
