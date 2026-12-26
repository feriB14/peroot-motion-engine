export interface PackageAssetInput {
  id: string;
  sourcePath: string;
  category: string;
}

export interface PackageConfig {
  projectId: string;
  projectName: string;
  outputDirectory: string;
  assets: PackageAssetInput[];
  overwrite: boolean;
}

export interface PackagedAsset {
  id: string;
  category: string;
  filename: string;
  relativePath: string;
  sizeBytes: number;
  sourcePath: string;
}

export interface AssetPackageManifest {
  packageId: string;
  projectId: string;
  projectName: string;
  createdAt: string;
  totalAssets: number;
  totalBytes: number;
  assets: PackagedAsset[];
}

export interface PackageResult {
  success: boolean;
  packageDirectory: string;
  manifestPath?: string;
  manifest?: AssetPackageManifest;
  missingFiles: string[];
  errors: string[];
}
