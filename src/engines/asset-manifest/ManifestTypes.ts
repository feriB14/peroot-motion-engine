import { VisualAsset } from "../visual-assets/VisualAssetTypes";

export interface ManifestScene {
  id: string;
  title: string;
  assetIds: string[];
}

export interface ManifestMetadata {
  projectId: string;
  projectName: string;
  version: string;
  createdAt: string;
  updatedAt: string;
}

export interface VisualAssetManifest {
  schemaVersion: string;
  metadata: ManifestMetadata;
  assets: VisualAsset[];
  scenes: ManifestScene[];
}

export interface ManifestValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export interface ManifestSummary {
  totalAssets: number;
  totalScenes: number;
  plannedAssets: number;
  generatedAssets: number;
  approvedAssets: number;
  rejectedAssets: number;
}
