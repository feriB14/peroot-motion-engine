import type {
  RenderAdapter,
  RenderJob,
  RenderProfile,
  RenderResult,
} from "./RenderTypes";

import { resolveRenderProfile } from "./RenderProfile";
import { createRenderResult } from "./RenderReport";
import { RenderJobQueue } from "./RenderJobQueue";
import { RenderCancellationRegistry } from "./RenderCancellation";

import { RenderProgressReporter } from "../render-progress/RenderProgressReporter";

export class RenderExecutor {
  constructor(
    private queue: RenderJobQueue,
    private adapter: RenderAdapter,
    private cancellations: RenderCancellationRegistry
  ) {}

  async execute(job: RenderJob): Promise<RenderResult> {
    const controller = this.cancellations.create(job.id);

    const project = job.input.inputProps?.project;

    const projectId =
      typeof project === "object" &&
      project !== null &&
      "id" in project &&
      typeof project.id === "string"
        ? project.id
        : undefined;

    const reporter = new RenderProgressReporter({
      jobId: job.id,
      projectId,
    });

    try {
      const quality =
        job.input.profile?.quality ?? "standard";

      const profile: RenderProfile =
        resolveRenderProfile(quality, job.input.profile);

      reporter.start();

      await this.adapter.render({
        serveUrl: job.input.serveUrl,
        compositionId: job.input.compositionId,
        outputLocation: job.input.outputLocation,
        inputProps: job.input.inputProps ?? {},
        profile,
        signal: controller.signal,

        onProgress: (progress) => {
          this.queue.updateProgress(job.id, progress);

          reporter.report({
            progress: progress.progress,
          });
        },
      });

      const status = controller.signal.aborted
        ? "cancelled"
        : "completed";

      this.queue.finish(job.id, status);

      if (status === "completed") {
        reporter.complete();
      } else {
        reporter.cancel();
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error);

      const cancelled = controller.signal.aborted;

      this.queue.finish(
        job.id,
        cancelled ? "cancelled" : "failed",
        message
      );

      if (cancelled) {
        reporter.cancel();
      } else {
        reporter.fail(message);
      }
    } finally {
      this.cancellations.release(job.id);
    }

    const finished = this.queue.get(job.id) ?? job;

    return createRenderResult(finished);
  }
}
