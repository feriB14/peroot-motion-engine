import {
  ImageGenerationRequest,
  ImageProviderConfig,
} from "./ImageProviderTypes";

export const validateImageRequest = (
  request: ImageGenerationRequest,
): string[] => {
  const errors: string[] = [];

  if (!request.prompt.trim()) {
    errors.push("Prompt is required");
  }

  if (request.width <= 0 || request.height <= 0) {
    errors.push("Image dimensions must be positive");
  }

  if (!Number.isInteger(request.count) || request.count < 1) {
    errors.push("Count must be a positive integer");
  }

  if (request.count > 10) {
    errors.push("Maximum image count is 10");
  }

  return errors;
};

export const validateProviderConfig = (
  config: ImageProviderConfig,
): string[] => {
  const errors: string[] = [];

  if (!config.id.trim()) {
    errors.push("Provider ID is required");
  }

  if (!config.name.trim()) {
    errors.push("Provider name is required");
  }

  if (config.timeoutMs <= 0) {
    errors.push("Timeout must be positive");
  }

  return errors;
};

export const createImageRequestId = (
  providerId: string,
  index: number,
): string => {
  return `${providerId}-image-${index + 1}`;
};

export const normalizeImageFormat = (
  format?: ImageGenerationRequest["outputFormat"],
): string => {
  switch (format) {
    case "jpeg":
      return "image/jpeg";
    case "webp":
      return "image/webp";
    default:
      return "image/png";
  }
};
