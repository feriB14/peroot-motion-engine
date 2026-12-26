import type { VideoProject } from "../VideoTypes";
import type {
  ProjectAutomationAdapter,
} from "./IntegrationTypes";
import type { RenderResult } from "../rendering/RenderTypes";

export class ProjectAutomationIntegration {
  constructor(private adapter?: ProjectAutomationAdapter) {}

  async beforeRender(project: VideoProject): Promise<void> {
    await this.adapter?.beforeRender?.(project);
  }

  async afterRender(
    project: VideoProject,
    result: RenderResult
  ): Promise<void> {
    await this.adapter?.afterRender?.(project, result);
  }

  async onFailure(
    project: VideoProject,
    error: string
  ): Promise<void> {
    await this.adapter?.onFailure?.(project, error);
  }
}
