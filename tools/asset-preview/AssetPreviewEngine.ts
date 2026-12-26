import type {
  PreviewConfig,
  PreviewRequest,
  PreviewResult,
} from "./PreviewTypes";

import {FFmpegPreviewProvider} from "./FFmpegPreviewProvider";

export class AssetPreviewEngine {
  private provider: FFmpegPreviewProvider;

  constructor(config: PreviewConfig = {}) {
    this.provider = new FFmpegPreviewProvider(config);
  }

  generate(request: PreviewRequest): Promise<PreviewResult> {
    return this.provider.generate(request);
  }

  generateBatch(
    requests: PreviewRequest[],
  ): Promise<PreviewResult[]> {
    return Promise.all(
      requests.map((request) => this.generate(request)),
    );
  }
}
