import type {
  ConversionFormat,
  ConversionMediaType,
  ConversionRequest,
} from "./ConversionTypes";

const FORMAT_TYPES: Record<ConversionFormat, ConversionMediaType> = {
  png: "image",
  jpg: "image",
  webp: "image",
  wav: "audio",
  mp3: "audio",
  ogg: "audio",
  mp4: "video",
  webm: "video",
};

export const getConversionFormat = (path: string): string => {
  const clean = path.split("?")[0].split("#")[0];
  const index = clean.lastIndexOf(".");

  return index < 0 ? "" : clean.slice(index + 1).toLowerCase();
};

export const isValidConversion = (
  request: ConversionRequest,
): boolean => {
  return (
    request.inputPath.trim().length > 0 &&
    request.outputPath.trim().length > 0 &&
    FORMAT_TYPES[request.inputFormat] === request.mediaType &&
    FORMAT_TYPES[request.outputFormat] === request.mediaType &&
    request.inputFormat !== request.outputFormat
  );
};

export const getConversionMimeType = (
  format: ConversionFormat,
): string => {
  const mimeTypes: Record<ConversionFormat, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    webp: "image/webp",
    wav: "audio/wav",
    mp3: "audio/mpeg",
    ogg: "audio/ogg",
    mp4: "video/mp4",
    webm: "video/webm",
  };

  return mimeTypes[format];
};

export const normalizeQuality = (
  quality: number | undefined,
  fallback = 85,
): number => {
  const value = quality ?? fallback;

  return Math.max(1, Math.min(100, Math.round(value)));
};
