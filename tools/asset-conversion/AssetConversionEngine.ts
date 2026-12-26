import type {
  ConversionProvider,
  ConversionRequest,
  ConversionResult,
} from "./ConversionTypes";

export class AssetConversionEngine {
  private providers = new Map<string, ConversionProvider>();

  registerProvider(provider: ConversionProvider): void {
    this.providers.set(provider.id, provider);
  }

  getProvider(id: string): ConversionProvider | undefined {
    return this.providers.get(id);
  }

  getProviders(): string[] {
    return Array.from(this.providers.keys());
  }

  async convert(
    request: ConversionRequest,
    providerId = "ffmpeg",
  ): Promise<ConversionResult> {
    const provider = this.providers.get(providerId);

    if (!provider) {
      return {
        success: false,
        inputPath: request.inputPath,
        outputPath: request.outputPath,
        mediaType: request.mediaType,
        inputFormat: request.inputFormat,
        outputFormat: request.outputFormat,
        error: `Provider not registered: ${providerId}`,
      };
    }

    if (!provider.supports(request)) {
      return {
        success: false,
        inputPath: request.inputPath,
        outputPath: request.outputPath,
        mediaType: request.mediaType,
        inputFormat: request.inputFormat,
        outputFormat: request.outputFormat,
        error: "Provider does not support this conversion.",
      };
    }

    return provider.convert(request);
  }
}
