import type {
  AssetCategory,
  AssetMediaType,
  AssetMetadata,
} from "../asset-catalog/AssetCatalogTypes";

export interface AssetImportRequest {
  path: string;
  filename?: string;
  name?: string;
  category?: AssetCategory;
  tags?: string[];
  description?: string;
  source?: string;
  width?: number;
  height?: number;
  sizeBytes?: number;
}

export interface AssetImportResult {
  success: boolean;
  asset?: AssetMetadata;
  error?: string;
  skipped?: boolean;
}

export interface AssetImportBatchResult {
  total: number;
  imported: number;
  skipped: number;
  failed: number;
  results: AssetImportResult[];
}

export interface DetectedAssetType {
  mediaType: AssetMediaType;
  format: string;
  mimeType: string;
  category: AssetCategory;
}
