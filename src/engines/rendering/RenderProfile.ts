import type { RenderProfile, RenderQuality } from "./RenderTypes";

const PROFILES: Record<RenderQuality, RenderProfile> = {
  draft: {
    quality: "draft",
    codec: "h264",
    crf: 28,
    scale: 0.5,
    concurrency: 2,
    pixelFormat: "yuv420p",
  },
  standard: {
    quality: "standard",
    codec: "h264",
    crf: 20,
    scale: 1,
    concurrency: 2,
    pixelFormat: "yuv420p",
  },
  high: {
    quality: "high",
    codec: "h264",
    crf: 16,
    scale: 1,
    concurrency: 2,
    pixelFormat: "yuv420p",
  },
  ultra: {
    quality: "ultra",
    codec: "h265",
    crf: 14,
    scale: 1,
    concurrency: 1,
    pixelFormat: "yuv420p",
  },
};

export const getRenderProfile = (
  quality: RenderQuality = "standard"
): RenderProfile => ({
  ...PROFILES[quality],
});

export const resolveRenderProfile = (
  quality: RenderQuality = "standard",
  overrides: Partial<RenderProfile> = {}
): RenderProfile => ({
  ...getRenderProfile(quality),
  ...overrides,
  quality,
});
