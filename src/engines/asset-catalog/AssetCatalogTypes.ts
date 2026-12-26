export type AssetCategory =
  | "background"
  | "character"
  | "object"
  | "icon"
  | "map"
  | "texture"
  | "audio"
  | "font"
  | "other";

export type AssetMediaType = "image" | "audio" | "video" | "font" | "other";

export interface AssetMetadata {
  id: string;
  name: string;
  filename: string;
  path: string;
  category: AssetCategory;
  mediaType: AssetMediaType;
  format?: string;
  mimeType?: string;
  width?: number;
  height?: number;
  durationFrames?: number;
  sizeBytes?: number;
  tags: string[];
  description?: string;
  source?: string;
  createdAt: number;
  updatedAt: number;
}

export interface AssetCatalogFilter {
  category?: AssetCategory;
  mediaType?: AssetMediaType;
  format?: string;
  tags?: string[];
  keyword?: string;
}

export interface AssetCatalogSummary {
  totalAssets: number;
  totalBytes: number;
  categoryCounts: Record<string, number>;
  mediaTypeCounts: Record<string, number>;
}
