import {
  AssetConfig,
  AssetType,
} from "./AssetTypes";

export const getAssetPath = (
  asset: AssetConfig
): string => {
  return asset.src.startsWith("/")
    ? asset.src
    : `/${asset.src}`;
};

export const filterAssets = (
  assets: AssetConfig[],
  type?: AssetType
): AssetConfig[] => {
  if (!type) return [...assets];

  return assets.filter(
    (asset) => asset.type === type
  );
};

export const validateAssetIds = (
  assets: AssetConfig[]
): string[] => {
  const seen = new Set<string>();
  const duplicates: string[] = [];

  for (const asset of assets) {
    if (seen.has(asset.id)) {
      duplicates.push(asset.id);
    }

    seen.add(asset.id);
  }

  return duplicates;
};
