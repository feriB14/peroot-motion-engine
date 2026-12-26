export type AssetCategory =
  | "background"
  | "building"
  | "nature"
  | "furniture"
  | "transport"
  | "prop";

export type AssetKind =
  | "office"
  | "village"
  | "school"
  | "house"
  | "tree"
  | "table"
  | "chair"
  | "motorcycle"
  | "book"
  | "clock"
  | "road";

export interface AssetDefinition {
  id: string;
  name: string;
  category: AssetCategory;
  kind: AssetKind;
  tags: string[];
  width: number;
  height: number;
}

export interface AssetRendererProps {
  assetId: string;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  opacity?: number;
}
