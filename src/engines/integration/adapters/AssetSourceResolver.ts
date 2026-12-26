import type { AssetCatalogEngine } from "../../asset-catalog/AssetCatalogEngine";
import type { AssetMediaType } from "../../asset-catalog/AssetCatalogTypes";

export function resolveCatalogSource(
  source: string,
  catalog: AssetCatalogEngine,
  mediaType?: AssetMediaType
): string {
  const normalized = source.startsWith("asset://")
    ? source.slice(8)
    : source;

  const asset = catalog.get(normalized) ??
    catalog.getAll().find((item) => {
      const matches =
        item.path === normalized ||
        item.filename === normalized ||
        item.name === normalized;

      return matches && (!mediaType || item.mediaType === mediaType);
    });

  if (!asset) return source;

  if (mediaType && asset.mediaType !== mediaType) {
    throw new Error(
      `Tipe aset tidak sesuai: ${asset.name}. Diharapkan ${mediaType}.`
    );
  }

  return asset.path;
}
