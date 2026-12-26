import {
  RenderProgressMonitor,
  renderProgressMonitor,
} from "./RenderProgressMonitor";

import { RenderProgressUpdate } from "./RenderProgressTypes";

export type RemotionProgressData = {
  progress: number;
  renderedFrames?: number;
  encodedFrames?: number;
  stitchStage?: string;
};

export type RenderProgressReporterOptions = {
  jobId: string;
  projectId?: string;
  monitor?: RenderProgressMonitor;
};

export class RenderProgressReporter {
  private monitor: RenderProgressMonitor;
  private jobId: string;
  private projectId?: string;
  private started = false;
  private finished = false;

  constructor(options: RenderProgressReporterOptions) {
    this.jobId = options.jobId;
    this.projectId = options.projectId;
    this.monitor = options.monitor ?? renderProgressMonitor;
  }

  start(): void {
    if (this.started || this.finished) return;

    this.started = true;
    this.monitor.start(this.jobId, this.projectId);
  }

  report(data: RemotionProgressData): void {
    if (this.finished) return;

    if (!this.started) {
      this.start();
    }

    const update: RenderProgressUpdate = {
      progress: data.progress * 100,
      renderedFrames: data.renderedFrames,
      encodedFrames: data.encodedFrames,
      message: data.stitchStage
        ? `Render: ${data.stitchStage}`
        : "Sedang merender",
    };

    this.monitor.update(this.jobId, update);
  }

  complete(): void {
    if (this.finished) return;

    if (!this.started) this.start();

    this.finished = true;
    this.monitor.complete(this.jobId);
  }

  fail(message?: string): void {
    if (this.finished) return;

    this.finished = true;
    this.monitor.fail(this.jobId, message);
  }

  cancel(): void {
    if (this.finished) return;

    this.finished = true;
    this.monitor.cancel(this.jobId);
  }

  getProgress() {
    return this.monitor.get(this.jobId);
  }
}

export function createRenderProgressReporter(
  options: RenderProgressReporterOptions
) {
  const reporter = new RenderProgressReporter(options);

  return {
    reporter,
    onProgress: (data: RemotionProgressData) =>
      reporter.report(data),
    onComplete: () => reporter.complete(),
    onError: (error: unknown) =>
      reporter.fail(
        error instanceof Error ? error.message : String(error)
      ),
    onCancel: () => reporter.cancel(),
  };
}
