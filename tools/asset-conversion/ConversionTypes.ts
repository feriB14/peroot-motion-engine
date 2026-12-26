export type ConversionMediaType = "image" | "audio" | "video";

export type ConversionFormat =
  | "png"
  | "jpg"
  | "webp"
  | "wav"
  | "mp3"
  | "ogg"
  | "mp4"
  | "webm";

export interface ConversionRequest {
  inputPath: string;
  outputPath: string;
  mediaType: ConversionMediaType;
  inputFormat: ConversionFormat;
  outputFormat: ConversionFormat;
  quality?: number;
  overwrite?: boolean;
}

export interface ConversionResult {
  success: boolean;
  inputPath: string;
  outputPath: string;
  mediaType: ConversionMediaType;
  inputFormat: ConversionFormat;
  outputFormat: ConversionFormat;
  error?: string;
}

export interface ConversionConfig {
  ffmpegPath?: string;
  imageToolPath?: string;
  defaultQuality?: number;
  timeoutMs?: number;
}

export interface ConversionProvider {
  readonly id: string;
  supports(request: ConversionRequest): boolean;
  convert(request: ConversionRequest): Promise<ConversionResult>;
}
