import type { VideoProject } from "../../VideoTypes";
import type {
  ProjectCompositionAdapter,
  ProjectCompositionResult,
} from "../IntegrationTypes";
import { CompositionEngineAdapter } from "../CompositionEngineAdapter";

export class DefaultCompositionAdapter implements ProjectCompositionAdapter {
  private adapter = new CompositionEngineAdapter();

  build(project: VideoProject): ProjectCompositionResult {
    return this.adapter.build(project);
  }
}
