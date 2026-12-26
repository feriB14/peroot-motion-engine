import type { VideoProject } from "../VideoTypes";
import type {
  ProjectCompositionAdapter,
  ProjectCompositionResult,
} from "./IntegrationTypes";

export class ProjectCompositionIntegration {
  constructor(private adapter: ProjectCompositionAdapter) {}

  async build(project: VideoProject): Promise<ProjectCompositionResult> {
    const result = await this.adapter.build(project);

    if (!result?.compositionId?.trim()) {
      throw new Error("Composition adapter tidak menghasilkan compositionId.");
    }

    return result;
  }
}
