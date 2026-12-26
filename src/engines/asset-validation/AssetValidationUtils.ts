import type {AssetMetadata} from "../asset-catalog/AssetCatalogTypes";
import type {
  AssetValidationConfig,
  AssetValidationIssue,
} from "./AssetValidationTypes";

export const validateAssetMetadata = (
  asset: AssetMetadata,
  config: AssetValidationConfig = {},
): AssetValidationIssue[] => {
  const issues: AssetValidationIssue[] = [];

  const add = (
    code: string,
    severity: "error" | "warning" | "info",
    message: string,
  ) => {
    issues.push({
      assetId: asset.id || "unknown",
      code,
      severity,
      message,
    });
  };

  if (!asset.id?.trim()) {
    add("MISSING_ID", "error", "Asset ID is empty.");
  }

  if (!asset.name?.trim()) {
    add("MISSING_NAME", "error", "Asset name is empty.");
  }

  if (!asset.filename?.trim()) {
    add("MISSING_FILENAME", "error", "Filename is empty.");
  }

  if (!asset.path?.trim()) {
    add("MISSING_PATH", "error", "Asset path is empty.");
  } else if (
    asset.path.includes("\\") ||
    asset.path.split("/").includes("..")
  ) {
    add("INVALID_PATH", "error", "Asset path contains invalid segments.");
  }

  if (!asset.mediaType) {
    add("MISSING_MEDIA_TYPE", "error", "Media type is missing.");
  }

  if (!asset.category) {
    add("MISSING_CATEGORY", "error", "Asset category is missing.");
  }

  if (!asset.format?.trim()) {
    add("MISSING_FORMAT", "warning", "Asset format is missing.");
  }

  if (
    asset.sizeBytes !== undefined &&
    (!Number.isFinite(asset.sizeBytes) || asset.sizeBytes < 0)
  ) {
    add("INVALID_SIZE", "error", "Asset size must be a non-negative number.");
  }

  if (
    config.maximumSizeBytes !== undefined &&
    asset.sizeBytes !== undefined &&
    asset.sizeBytes > config.maximumSizeBytes
  ) {
    add("SIZE_LIMIT_EXCEEDED", "warning", "Asset exceeds configured size limit.");
  }

  if (config.requireDescription && !asset.description?.trim()) {
    add("MISSING_DESCRIPTION", "warning", "Asset description is required.");
  }

  if (config.requireTags && asset.tags.length === 0) {
    add("MISSING_TAGS", "warning", "Asset must have at least one tag.");
  }

  if (config.requireDimensions && asset.mediaType === "image") {
    if (!asset.width || !asset.height) {
      add("MISSING_DIMENSIONS", "error", "Image dimensions are missing.");
    }
  }

  if (
    asset.width !== undefined &&
    (!Number.isFinite(asset.width) || asset.width <= 0)
  ) {
    add("INVALID_WIDTH", "error", "Image width must be positive.");
  }

  if (
    asset.height !== undefined &&
    (!Number.isFinite(asset.height) || asset.height <= 0)
  ) {
    add("INVALID_HEIGHT", "error", "Image height must be positive.");
  }

  if (
    config.minimumWidth !== undefined &&
    asset.width !== undefined &&
    asset.width < config.minimumWidth
  ) {
    add("WIDTH_BELOW_MINIMUM", "warning", "Image width is below minimum.");
  }

  if (
    config.minimumHeight !== undefined &&
    asset.height !== undefined &&
    asset.height < config.minimumHeight
  ) {
    add("HEIGHT_BELOW_MINIMUM", "warning", "Image height is below minimum.");
  }

  return issues;
};

export const findDuplicateAssetIds = (
  assets: AssetMetadata[],
): string[] => {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const asset of assets) {
    if (seen.has(asset.id)) {
      duplicates.add(asset.id);
    }

    seen.add(asset.id);
  }

  return Array.from(duplicates);
};
