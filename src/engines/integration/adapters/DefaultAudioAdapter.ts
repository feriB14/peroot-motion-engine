import type { VideoProject } from "../../VideoTypes";
import type { ProjectAudioAdapter } from "../IntegrationTypes";
import type { AssetCatalogEngine } from "../../asset-catalog/AssetCatalogEngine";
import { resolveCatalogSource } from "./AssetSourceResolver";
import { AudioProjectPreparer } from "../../audio-project";

export class DefaultAudioAdapter implements ProjectAudioAdapter {
  private preparer = new AudioProjectPreparer();

  constructor(private catalog: AssetCatalogEngine) {}

  prepare(project: VideoProject): VideoProject {
    const prepared = this.preparer.prepare(project, {
      strict: true,
      normalizeVolume: true,
      validateSources: true,
    });

    const audios = (prepared.project.audios ?? []).map((audio) => ({
      ...audio,
      src: resolveCatalogSource(
        audio.src,
        this.catalog,
        "audio"
      ),
    }));

    return {
      ...prepared.project,
      audios,
    };
  }

  getCatalog(): AssetCatalogEngine {
    return this.catalog;
  }
}
