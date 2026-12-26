import type {
  AssetCategory,
  AssetMediaType,
  AssetMetadata,
} from "../asset-catalog/AssetCatalogTypes";

export type AssetSearchSort =
  | "name"
  | "size"
  | "newest"
  | "oldest"
  | "relevance";

export interface AssetSearchQuery {
  keyword?: string;
  keywords?: string[];
  category?: AssetCategory;
  mediaType?: AssetMediaType;
  format?: string;
  tags?: string[];
  sort?: AssetSearchSort;
  page?: number;
  pageSize?: number;
}

export interface AssetSearchResultItem {
  asset: AssetMetadata;
  score: number;
}

export interface AssetSearchResult {
  items: AssetSearchResultItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
