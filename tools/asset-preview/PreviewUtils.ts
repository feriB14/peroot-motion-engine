import type {PreviewRequest} from "./PreviewTypes";

export const validatePreviewRequest = (
  request: PreviewRequest,
): string | undefined => {
  if (!request.inputPath.trim()) {
    return "Input path is required.";
  }

  if (!request.outputPath.trim()) {
    return "Output path is required.";
  }

  if (
    request.width !== undefined &&
    (!Number.isFinite(request.width) || request.width <= 0)
  ) {
    return "Preview width must be positive.";
  }

  if (
    request.height !== undefined &&
    (!Number.isFinite(request.height) || request.height <= 0)
  ) {
    return "Preview height must be positive.";
  }

  if (
    request.timestampSeconds !== undefined &&
    (!Number.isFinite(request.timestampSeconds) ||
      request.timestampSeconds < 0)
  ) {
    return "Timestamp cannot be negative.";
  }

  return undefined;
};

export const getPreviewDimensions = (
  width = 320,
  height = 180,
) => ({
  width: Math.max(1, Math.round(width)),
  height: Math.max(1, Math.round(height)),
});

export const createThumbnailFilter = (
  width: number,
  height: number,
): string => {
  return `scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2`;
};
