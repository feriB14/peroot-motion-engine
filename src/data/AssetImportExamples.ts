import {AssetCatalogEngine} from "../engines/asset-catalog/AssetCatalogEngine";
import {AssetImportEngine} from "../engines/asset-import/AssetImportEngine";

export const createAssetImportExample = () => {
  const catalog = new AssetCatalogEngine();
  const importer = new AssetImportEngine(catalog);

  const result = importer.importBatch([
    {
      path: "/images/generated/kelud-background.png",
      category: "background",
      tags: ["kelud", "historical", "background"],
      width: 1920,
      height: 1080,
      sizeBytes: 850000,
    },
    {
      path: "/audio/music/documentary.mp3",
      tags: ["documentary", "music"],
      sizeBytes: 3200000,
    },
    {
      path: "/fonts/Inter-Regular.ttf",
      tags: ["typography", "font"],
    },
  ]);

  return {
    result,
    catalog: catalog.getAll(),
    summary: catalog.getSummary(),
  };
};
