import type {
  AssetCatalogFilter,
  AssetMetadata,
} from "./AssetCatalogTypes";

export const normalizeAssetKeyword = (value: string): string =>
  value.trim().toLowerCase();

export const createAssetMetadataId = (
  filename: string,
): string => {
  const normalized = filename
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `asset-${normalized}`;
};

export const matchesAssetFilter = (
  asset: AssetMetadata,
  filter: AssetCatalogFilter,
): boolean => {
  if (filter.category && asset.category !== filter.category) {
    return false;
  }

  if (filter.mediaType && asset.mediaType !== filter.mediaType) {
    return false;
  }

  if (
    filter.format &&
    asset.format?.toLowerCase() !== filter.format.toLowerCase()
  ) {
    return false;
  }

  if (
    filter.tags?.length &&
    !filter.tags.every((tag) =>
      asset.tags.some(
        (assetTag) =>
          normalizeAssetKeyword(assetTag) ===
          normalizeAssetKeyword(tag),
      ),
    )
  ) {
    return false;
  }

  if (filter.keyword) {
    const keyword = normalizeAssetKeyword(filter.keyword);

    const searchable = [
      asset.name,
      asset.filename,
      asset.description ?? "",
      asset.category,
      ...asset.tags,
    ]
      .join(" ")
      .toLowerCase();

    if (!searchable.includes(keyword)) return false;
  }

  return true;
};

export const sortAssetsByName = (
  assets: AssetMetadata[],
): AssetMetadata[] => {
  return [...assets].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
};

export const calculateCatalogBytes = (
  assets: AssetMetadata[],
): number => {
  return assets.reduce(
    (total, asset) => total + Math.max(0, asset.sizeBytes ?? 0),
    0,
  );
};
