import type {AssetDependency} from "../asset-dependency/AssetDependencyTypes";
import type {CleanupAsset} from "./AssetCleanupTypes";
import {AssetCleanupEngine} from "./AssetCleanupEngine";

export const cleanupExampleAssets: CleanupAsset[] = [
  {
    id: "asset-kelud-01",
    name: "Latar Gunung Kelud",
    path: "/images/generated/kelud-background.png",
    sizeBytes: 850000,
  },
  {
    id: "asset-kelud-02",
    name: "Latar Kawah Kelud",
    path: "/images/generated/kelud-crater.png",
    sizeBytes: 920000,
  },
  {
    id: "asset-unused-01",
    name: "Aset tidak terpakai",
    path: "/images/generated/unused-image.png",
    sizeBytes: 450000,
  },
];

export const createCleanupExample = () => {
  const dependencies: AssetDependency[] = [
    {
      id: "scene:kelud-01->asset:asset-kelud-01:background",
      source: {
        id: "kelud-01",
        type: "scene",
      },
      target: {
        id: "asset-kelud-01",
        type: "asset",
      },
      relation: "background",
      createdAt: Date.now(),
    },
    {
      id: "scene:kelud-02->asset:asset-kelud-02:background",
      source: {
        id: "kelud-02",
        type: "scene",
      },
      target: {
        id: "asset-kelud-02",
        type: "asset",
      },
      relation: "background",
      createdAt: Date.now(),
    },
  ];

  const engine = new AssetCleanupEngine();

  return engine.analyze(
    cleanupExampleAssets,
    dependencies,
    {
      protectedAssetIds: ["asset-kelud-01"],
      includeUnreferenced: true,
    },
  );
};
