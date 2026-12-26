export interface DedupFileInput {
  id: string;
  path: string;
  sizeBytes?: number;
}

export interface HashedAsset {
  id: string;
  path: string;
  sizeBytes: number;
  hash: string;
}

export interface DuplicateGroup {
  hash: string;
  files: HashedAsset[];
  duplicateCount: number;
  reclaimableBytes: number;
}

export interface DedupResult {
  totalFiles: number;
  uniqueFiles: number;
  duplicateFiles: number;
  totalBytes: number;
  reclaimableBytes: number;
  groups: DuplicateGroup[];
  errors: string[];
}

export interface DedupConfig {
  algorithm: "sha256";
  concurrency: number;
  minimumSizeBytes: number;
}
