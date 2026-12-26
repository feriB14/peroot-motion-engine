import type {AssetSearchQuery} from "./AssetSearchTypes";

export const ASSET_SEARCH_PRESETS: Record<string, AssetSearchQuery> = {
  backgrounds: {
    category: "background",
    sort: "name",
  },

  characters: {
    category: "character",
    sort: "name",
  },

  audio: {
    mediaType: "audio",
    sort: "name",
  },

  images: {
    mediaType: "image",
    sort: "name",
  },

  newest: {
    sort: "newest",
    page: 1,
    pageSize: 20,
  },

  largest: {
    sort: "size",
    page: 1,
    pageSize: 20,
  },
};
