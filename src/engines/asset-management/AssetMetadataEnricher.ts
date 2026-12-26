import type { ManagedAssetMetadata } from "./AssetManagementTypes";
import type { AssetCatalogManager } from "./AssetCatalogManager";
import { probeMedia, type MediaProbeOptions } from "./MediaProbe";

export async function enrichAssetMetadata(
  assetId: string,
  filePath: string,
  catalog: AssetCatalogManager,
  options: MediaProbeOptions = {}
): Promise<ManagedAssetMetadata> {
  const asset = catalog.get(assetId);

  if (!asset) {
    throw new Error(`Asset tidak ditemukan: ${assetId}`);
  }

  try {
    if (asset.type === "video" || asset.type === "audio") {
      const media = await probeMedia(filePath, options);

      return catalog.update(assetId, {
        durationSeconds: media.durationSeconds,
        width: media.width,
        height: media.height,
        frameRate: media.frameRate,
        status: "ready",
        error: undefined,
      });
    }

    return catalog.update(assetId, {
      status: "ready",
      error: undefined,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : String(error);

    catalog.update(assetId, {
      status: "error",
      error: message,
    });

    throw error;
  }
}
