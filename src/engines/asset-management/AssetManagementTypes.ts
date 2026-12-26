export type ManagedAssetType =
  | "image"
  | "video"
  | "audio"
  | "font"
  | "other";

export type ManagedAssetStatus =
  | "pending"
  | "ready"
  | "error";

export type ManagedAssetMetadata = {
  id: string;
  name: string;
  type: ManagedAssetType;
  mimeType: string;
  extension: string;
  sizeBytes: number;
  lastModified?: number;
  checksum?: string;
  durationSeconds?: number;
  width?: number;
  height?: number;
  frameRate?: number;
  status: ManagedAssetStatus;
  location?: string;
  createdAt: number;
  updatedAt: number;
  tags: string[];
  error?: string;
};

export type AssetFileInput = {
  name: string;
  type: string;
  size: number;
  lastModified?: number;
};

export type AssetImportOptions = {
  maxSizeBytes?: number;
  allowedTypes?: ManagedAssetType[];
  duplicatePolicy?: "skip" | "replace" | "allow";
};

export type AssetImportResult = {
  imported: ManagedAssetMetadata[];
  skipped: string[];
  errors: string[];
};

export type AssetSearchOptions = {
  query?: string;
  type?: ManagedAssetType;
  status?: ManagedAssetStatus;
  tags?: string[];
};

export type AssetStorageAdapter = {
  store(
    assetId: string,
    file: Blob,
    fileName: string
  ): Promise<string>;

  remove(assetId: string): Promise<void>;

  read(assetId: string): Promise<Blob | undefined>;
};
