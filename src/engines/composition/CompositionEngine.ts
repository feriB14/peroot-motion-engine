import type { VideoProject } from "../VideoTypes";
import type { CompositionPlan } from "./CompositionTypes";
import { buildVideoComposition } from "./CompositionBuilder";
import { createCompositionManifest } from "./CompositionManifest";
import { createCompositionTimeline } from "./CompositionTimeline";

export class CompositionEngine {
  private currentPlan?: CompositionPlan;

  build(project: VideoProject): CompositionPlan {
    const plan = buildVideoComposition(project);
    this.currentPlan = plan;
    return plan;
  }

  getPlan(): CompositionPlan | undefined {
    return this.currentPlan;
  }

  getManifest() {
    if (!this.currentPlan) {
      throw new Error("Komposisi belum dibuat.");
    }

    return createCompositionManifest(
      this.currentPlan.composition
    );
  }

  getTimeline() {
    if (!this.currentPlan) {
      throw new Error("Komposisi belum dibuat.");
    }

    return createCompositionTimeline(
      this.currentPlan.composition.scenes
    );
  }

  clear(): void {
    this.currentPlan = undefined;
  }
}
