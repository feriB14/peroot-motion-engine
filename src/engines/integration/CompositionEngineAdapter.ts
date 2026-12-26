import type { VideoProject } from "../VideoTypes";
import { CompositionEngine } from "../composition/CompositionEngine";
import type { ProjectCompositionAdapter } from "./IntegrationTypes";

export class CompositionEngineAdapter
  implements ProjectCompositionAdapter
{
  private engine: CompositionEngine;

  constructor(
    private resolveCompositionId: (project: VideoProject) => string =
      () => "PERoot-Video"
  ) {
    this.engine = new CompositionEngine();
  }

  build(project: VideoProject) {
    const plan = this.engine.build(project);

    if (!plan.validation.valid) {
      throw new Error(
        "Komposisi tidak valid:\n" +
          plan.validation.errors.join("\n")
      );
    }

    const compositionId = this.resolveCompositionId(project);

    if (!compositionId?.trim()) {
      throw new Error("Composition ID tidak valid.");
    }

    return {
      compositionId,
      inputProps: { project },
      metadata: {
        ...this.engine.getManifest(),
        timeline: this.engine.getTimeline(),
        transitionCount: plan.composition.transitions.length,
        validation: plan.validation,
      },
    };
  }

  getEngine(): CompositionEngine {
    return this.engine;
  }

  clear(): void {
    this.engine.clear();
  }
}
