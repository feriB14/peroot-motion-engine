import { ImageProviderAdapter } from "./ImageProviderAdapter";

import {
  ImageGenerationRequest,
  ImageGenerationResult,
} from "./ImageProviderTypes";

export class MockImageProvider extends ImageProviderAdapter {
  id = "mock";
  name = "Mock Image Provider";

  status = "available" as const;

  async generate(
    request: ImageGenerationRequest,
  ): Promise<ImageGenerationResult> {
    const images = Array.from(
      { length: request.count },
      (_, index) => ({
        id: `mock-image-${index + 1}`,
        providerId: this.id,
        mimeType: "image/png",
        width: request.width,
        height: request.height,
      }),
    );

    return {
      success: true,
      providerId: this.id,
      images,
    };
  }
}
