import type {AssetMetadata} from "../engines/asset-catalog/AssetCatalogTypes";
import {AssetCatalogEngine} from "../engines/asset-catalog/AssetCatalogEngine";

export const sampleAssetCatalog: AssetMetadata[] = [
  {
    id: "asset-kelud-background",
    name: "Latar Gunung Kelud",
    filename: "kelud-background.png",
    path: "/images/generated/kelud-background.png",
    category: "background",
    mediaType: "image",
    format: "png",
    mimeType: "image/png",
    width: 1920,
    height: 1080,
    sizeBytes: 850000,
    tags: ["historical", "documentary", "generated"],
    description: "Ilustrasi latar Gunung Kelud.",
    source: "generated",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: "asset-lembu-suro",
    name: "Lembu Suro",
    filename: "lembu-suro.png",
    path: "/images/generated/lembu-suro.png",
    category: "character",
    mediaType: "image",
    format: "png",
    mimeType: "image/png",
    width: 1024,
    height: 1024,
    sizeBytes: 620000,
    tags: ["legend", "character", "generated"],
    description: "Interpretasi visual karakter Lembu Suro.",
    source: "generated",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
  {
    id: "asset-documentary-audio",
    name: "Musik Dokumenter",
    filename: "documentary.mp3",
    path: "/audio/music/documentary.mp3",
    category: "audio",
    mediaType: "audio",
    format: "mp3",
    mimeType: "audio/mpeg",
    sizeBytes: 3200000,
    tags: ["documentary", "music"],
    description: "Contoh metadata musik dokumenter.",
    source: "manual",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
];

export const createSampleAssetCatalog = () => {
  const catalog = new AssetCatalogEngine();

  for (const asset of sampleAssetCatalog) {
    catalog.add(asset);
  }

  return catalog;
};
