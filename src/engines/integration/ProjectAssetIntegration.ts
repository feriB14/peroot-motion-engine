import type { VideoProject } from "../VideoTypes";
import type { ProjectAssetAdapter } from "./IntegrationTypes";

export class ProjectAssetIntegration {
  constructor(private adapter?: ProjectAssetAdapter) {}

  async resolve(project: VideoProject): Promise<VideoProject> {
    if (!this.adapter) return project;

    const resolved = await this.adapter.resolve(project);

    if (!resolved) {
      throw new Error("Asset adapter tidak menghasilkan proyek.");
    }

    return resolved;
  }
}
