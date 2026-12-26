import type {AssetMetadata} from "../asset-catalog/AssetCatalogTypes";

export type AssetValidationSeverity = "error" | "warning" | "info";

export interface AssetValidationIssue {
  assetId: string;
  code: string;
  severity: AssetValidationSeverity;
  message: string;
}

export interface AssetValidationConfig {
  requireDescription?: boolean;
  requireTags?: boolean;
  requireDimensions?: boolean;
  minimumWidth?: number;
  minimumHeight?: number;
  maximumSizeBytes?: number;
}

export interface AssetValidationResult {
  valid: boolean;
  totalAssets: number;
  validAssets: number;
  invalidAssets: number;
  issues: AssetValidationIssue[];
}

export interface AssetValidationInput {
  assets: AssetMetadata[];
  config?: AssetValidationConfig;
}
