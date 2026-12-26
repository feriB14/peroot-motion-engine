import {
  ImageGenerationRequest,
  ImageGenerationResult,
  ImageProvider,
} from "./ImageProviderTypes";

export abstract class ImageProviderAdapter
  implements ImageProvider {

  abstract id: string;
  abstract name: string;

  status: "available" | "unavailable" | "disabled" =
    "unavailable";

  abstract generate(
    request: ImageGenerationRequest,
  ): Promise<ImageGenerationResult>;
}
