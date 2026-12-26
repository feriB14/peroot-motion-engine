import {
  ImageGenerationRequest,
  ImageGenerationResult,
} from "./ImageProviderTypes";

import {
  imageProviderRegistry,
} from "./ImageProviderRegistry";

import {
  validateImageRequest,
} from "./ImageProviderUtils";

export const generateImages = async (
  providerId: string,
  request: ImageGenerationRequest,
): Promise<ImageGenerationResult> => {
  const errors = validateImageRequest(request);

  if (errors.length > 0) {
    return {
      success: false,
      providerId,
      images: [],
      error: errors.join("; "),
    };
  }

  const provider = imageProviderRegistry.get(providerId);

  if (!provider) {
    return {
      success: false,
      providerId,
      images: [],
      error: `Provider not found: ${providerId}`,
    };
  }

  if (provider.status !== "available") {
    return {
      success: false,
      providerId,
      images: [],
      error: `Provider is not available: ${providerId}`,
    };
  }

  try {
    return await provider.generate(request);
  } catch (error) {
    return {
      success: false,
      providerId,
      images: [],
      error:
        error instanceof Error
          ? error.message
          : "Unknown image generation error",
    };
  }
};
