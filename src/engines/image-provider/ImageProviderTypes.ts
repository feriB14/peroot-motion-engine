export type ImageProviderStatus =
  | "available"
  | "unavailable"
  | "disabled";

export interface ImageGenerationRequest {
  prompt: string;
  negativePrompt?: string;
  width: number;
  height: number;
  count: number;
  seed?: number;
  outputFormat?: "png" | "jpeg" | "webp";
}

export interface GeneratedImage {
  id: string;
  providerId: string;
  url?: string;
  base64?: string;
  mimeType: string;
  width: number;
  height: number;
  seed?: number;
}

export interface ImageGenerationResult {
  success: boolean;
  providerId: string;
  images: GeneratedImage[];
  error?: string;
}

export interface ImageProviderConfig {
  id: string;
  name: string;
  enabled: boolean;
  endpoint?: string;
  apiKey?: string;
  timeoutMs: number;
}

export interface ImageProvider {
  id: string;
  name: string;
  status: ImageProviderStatus;

  generate(
    request: ImageGenerationRequest,
  ): Promise<ImageGenerationResult>;
}
