export type PreviewMediaType = "image" | "video" | "audio";

export interface PreviewRequest {
  inputPath: string;
  outputPath: string;
  mediaType: PreviewMediaType;
  width?: number;
  height?: number;
  timestampSeconds?: number;
  waveformDurationSeconds?: number;
  overwrite?: boolean;
}

export interface PreviewResult {
  success: boolean;
  inputPath: string;
  outputPath: string;
  mediaType: PreviewMediaType;
  error?: string;
}

export interface PreviewConfig {
  ffmpegPath?: string;
  timeoutMs?: number;
  defaultWidth?: number;
  defaultHeight?: number;
}
