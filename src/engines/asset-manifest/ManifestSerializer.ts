import { VisualAssetManifest } from "./ManifestTypes";

export const serializeManifest = (
  manifest: VisualAssetManifest,
): string => {
  return JSON.stringify(manifest, null, 2);
};

export const parseManifest = (
  json: string,
): VisualAssetManifest => {
  const parsed = JSON.parse(json);

  if (
    !parsed ||
    typeof parsed !== "object" ||
    !parsed.metadata ||
    !Array.isArray(parsed.assets) ||
    !Array.isArray(parsed.scenes)
  ) {
    throw new Error("Invalid visual asset manifest");
  }

  return parsed as VisualAssetManifest;
};
