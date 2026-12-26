import type {AssetMetadata} from "../asset-catalog/AssetCatalogTypes";
import type {
  AssetValidationConfig,
  AssetValidationIssue,
  AssetValidationResult,
} from "./AssetValidationTypes";

import {
  findDuplicateAssetIds,
  validateAssetMetadata,
} from "./AssetValidationUtils";

export class AssetValidationEngine {
  validate(
    assets: AssetMetadata[],
    config: AssetValidationConfig = {},
  ): AssetValidationResult {
    const issues: AssetValidationIssue[] = [];

    for (const asset of assets) {
      issues.push(...validateAssetMetadata(asset, config));
    }

    const duplicates = findDuplicateAssetIds(assets);

    for (const id of duplicates) {
      issues.push({
        assetId: id,
        code: "DUPLICATE_ID",
        severity: "error",
        message: "Duplicate asset ID detected.",
      });
    }

    const invalidIds = new Set(
      issues
        .filter((issue) => issue.severity === "error")
        .map((issue) => issue.assetId),
    );

    const invalidAssets = assets.filter((asset) =>
      invalidIds.has(asset.id),
    ).length;

    return {
      valid: !issues.some((issue) => issue.severity === "error"),
      totalAssets: assets.length,
      validAssets: assets.length - invalidAssets,
      invalidAssets,
      issues,
    };
  }

  validateOne(
    asset: AssetMetadata,
    config: AssetValidationConfig = {},
  ): AssetValidationIssue[] {
    return validateAssetMetadata(asset, config);
  }
}
