import { createHash } from "node:crypto";

export interface AssetHashInput {
  prompt: string;
  negativePrompt?: string;
  width: number;
  height: number;
  providerId?: string;
  seed?: number;
  format?: string;
}

export const createAssetHash = (
  input: AssetHashInput,
): string => {
  const normalized = {
    prompt: input.prompt.trim(),
    negativePrompt: input.negativePrompt?.trim() ?? "",
    width: input.width,
    height: input.height,
    providerId: input.providerId ?? "",
    seed: input.seed ?? null,
    format: input.format ?? "png",
  };

  return createHash("sha256")
    .update(JSON.stringify(normalized))
    .digest("hex");
};

export const createAssetVersionId = (
  assetId: string,
  version: number,
): string => {
  return `${assetId}-v${version}`;
};

export const getNextAssetVersion = (
  currentVersion: number,
): number => {
  return Math.max(0, currentVersion) + 1;
};

export const isAssetHashEqual = (
  first: string,
  second: string,
): boolean => {
  return first === second;
};

export const createCacheTimestamp = (): string => {
  return new Date().toISOString();
};
