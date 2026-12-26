import {createSampleAssetCatalog} from "./AssetCatalogExamples";
import {AssetSearchEngine} from "../engines/asset-search/AssetSearchEngine";

export const createAssetSearchExamples = () => {
  const catalog = createSampleAssetCatalog();
  const search = new AssetSearchEngine(catalog);

  return {
    kelud: search.search({
      keyword: "kelud",
    }),

    characters: search.search({
      category: "character",
    }),

    audio: search.search({
      mediaType: "audio",
    }),

    largestAssets: search.search({
      sort: "size",
      page: 1,
      pageSize: 10,
    }),
  };
};
