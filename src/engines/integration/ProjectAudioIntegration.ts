import type { VideoProject } from "../VideoTypes";
import type { ProjectAudioAdapter } from "./IntegrationTypes";

export class ProjectAudioIntegration {
  constructor(private adapter?: ProjectAudioAdapter) {}

  async prepare(project: VideoProject): Promise<VideoProject> {
    if (!this.adapter) return project;

    const prepared = await this.adapter.prepare(project);

    if (!prepared) {
      throw new Error("Audio adapter tidak menghasilkan proyek.");
    }

    return prepared;
  }
}
