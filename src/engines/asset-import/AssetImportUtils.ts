import {ASSET_EXTENSION_MAP} from "./AssetImportPresets";
import type {DetectedAssetType} from "./AssetImportTypes";

export const getFileExtension = (filename: string): string => {
  const clean = filename.split("?")[0].split("#")[0];
  const index = clean.lastIndexOf(".");

  return index >= 0 ? clean.slice(index + 1).toLowerCase() : "";
};

export const detectAssetType = (
  filename: string,
): DetectedAssetType | undefined => {
  const extension = getFileExtension(filename);
  const detected = ASSET_EXTENSION_MAP[extension];

  if (!detected) return undefined;

  return {
    ...detected,
    format: extension,
  };
};

export const getFilenameFromPath = (path: string): string => {
  const clean = path.split("?")[0].split("#")[0];
  return clean.split("/").pop() || "unnamed-asset";
};

export const createAssetName = (filename: string): string => {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};

export const createImportAssetId = (
  filename: string,
  path: string,
): string => {
  const source = `${path}:${filename}`;

  let hash = 2166136261;

  for (let index = 0; index < source.length; index++) {
    hash ^= source.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return `import-${(hash >>> 0).toString(16)}`;
};
