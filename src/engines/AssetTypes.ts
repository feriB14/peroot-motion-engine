export type AssetType =
  | "image"
  | "svg"
  | "audio"
  | "font";

export type AssetConfig = {
  id: string;
  type: AssetType;
  src: string;
  description?: string;
  metadata?: Record<string, unknown>;
};
