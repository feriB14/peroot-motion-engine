import type {AssetMetadata} from "../asset-catalog/AssetCatalogTypes";
import type {
  AssetSearchQuery,
  AssetSearchSort,
} from "./AssetSearchTypes";

const normalize = (value: string): string =>
  value.trim().toLowerCase();

export const getSearchTerms = (
  query: AssetSearchQuery,
): string[] => {
  return [
    ...(query.keyword ? query.keyword.split(/\s+/) : []),
    ...(query.keywords || []),
  ]
    .map(normalize)
    .filter(Boolean);
};

export const calculateSearchScore = (
  asset: AssetMetadata,
  terms: string[],
): number => {
  if (terms.length === 0) return 0;

  const name = normalize(asset.name);
  const filename = normalize(asset.filename);
  const description = normalize(asset.description || "");
  const tags = asset.tags.map(normalize);
  const category = normalize(asset.category);

  let score = 0;

  for (const term of terms) {
    if (name === term) score += 12;
    else if (name.includes(term)) score += 8;

    if (filename.includes(term)) score += 5;
    if (tags.some((tag) => tag === term)) score += 7;
    if (tags.some((tag) => tag.includes(term))) score += 4;
    if (category.includes(term)) score += 3;
    if (description.includes(term)) score += 2;
  }

  return score;
};

export const matchesSearchFilters = (
  asset: AssetMetadata,
  query: AssetSearchQuery,
): boolean => {
  if (query.category && asset.category !== query.category) {
    return false;
  }

  if (query.mediaType && asset.mediaType !== query.mediaType) {
    return false;
  }

  if (
    query.format &&
    asset.format?.toLowerCase() !== query.format.toLowerCase()
  ) {
    return false;
  }

  if (
    query.tags?.length &&
    !query.tags.every((tag) =>
      asset.tags.some(
        (assetTag) =>
          normalize(assetTag) === normalize(tag),
      ),
    )
  ) {
    return false;
  }

  return true;
};

export const sortSearchResults = <T extends {
  asset: AssetMetadata;
  score: number;
}>(
  items: T[],
  sort: AssetSearchSort = "relevance",
): T[] => {
  return [...items].sort((a, b) => {
    switch (sort) {
      case "name":
        return a.asset.name.localeCompare(b.asset.name);

      case "size":
        return (b.asset.sizeBytes || 0) -
          (a.asset.sizeBytes || 0);

      case "newest":
        return b.asset.createdAt - a.asset.createdAt;

      case "oldest":
        return a.asset.createdAt - b.asset.createdAt;

      case "relevance":
      default:
        return b.score - a.score;
    }
  });
};
