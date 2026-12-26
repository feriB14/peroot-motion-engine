import type {
  RenderAdapter,
  RenderAdapterInput,
} from "./RenderTypes";

export class RemotionRenderAdapter implements RenderAdapter {
  async render(input: RenderAdapterInput): Promise<void> {
    if (input.signal.aborted) {
      throw new Error("Render dibatalkan sebelum dimulai.");
    }

    const renderer = await import("@remotion/renderer");

    const composition = await renderer.selectComposition({
      serveUrl: input.serveUrl,
      id: input.compositionId,
      inputProps: input.inputProps,
      logLevel: "error",
    });

    if (input.signal.aborted) {
      throw new Error("Render dibatalkan sebelum proses dimulai.");
    }

    await renderer.renderMedia({
      composition,
      serveUrl: input.serveUrl,
      codec: input.profile.codec,
      outputLocation: input.outputLocation,
      inputProps: input.inputProps,
      crf: input.profile.crf,
      scale: input.profile.scale,
      concurrency: input.profile.concurrency,
      pixelFormat: input.profile.pixelFormat,
      logLevel: "error",
      cancelSignal: (cancel) => {
        const cancelRender = () => cancel();

        if (input.signal.aborted) {
          cancelRender();
        } else {
          input.signal.addEventListener("abort", cancelRender, {
            once: true,
          });
        }
      },
      onProgress: (event) => {
        input.onProgress({
          progress: event.progress ?? 0,
          renderedFrames: event.renderedFrames,
          encodedFrames: event.encodedFrames,
          stitchStage: event.stitchStage,
        });
      },
    });
  }
}
