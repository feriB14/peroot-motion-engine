import type { RenderProgress } from "./RenderTypes";

export const normalizeRenderProgress = (
  value: unknown
): RenderProgress => {
  if (typeof value === "number") {
    return {
      progress: Math.max(0, Math.min(1, value)),
    };
  }

  if (!value || typeof value !== "object") {
    return { progress: 0 };
  }

  const item = value as Record<string, unknown>;
  const raw =
    typeof item.progress === "number" ? item.progress : 0;

  return {
    progress: Math.max(0, Math.min(1, raw)),
    renderedFrames:
      typeof item.renderedFrames === "number"
        ? item.renderedFrames
        : undefined,
    encodedFrames:
      typeof item.encodedFrames === "number"
        ? item.encodedFrames
        : undefined,
    stitchStage:
      typeof item.stitchStage === "string"
        ? item.stitchStage
        : undefined,
    message:
      typeof item.message === "string"
        ? item.message
        : undefined,
  };
};
