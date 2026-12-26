import type {ConversionFormat} from "./ConversionTypes";

export const IMAGE_CONVERSION_PRESETS = {
  webOptimized: {
    format: "webp" as ConversionFormat,
    quality: 82,
  },
  highQuality: {
    format: "png" as ConversionFormat,
    quality: 100,
  },
  compressed: {
    format: "jpg" as ConversionFormat,
    quality: 85,
  },
};

export const AUDIO_CONVERSION_PRESETS = {
  narration: {
    format: "mp3" as ConversionFormat,
    quality: 192,
  },
  analysis: {
    format: "wav" as ConversionFormat,
    quality: 100,
  },
  compact: {
    format: "ogg" as ConversionFormat,
    quality: 128,
  },
};
