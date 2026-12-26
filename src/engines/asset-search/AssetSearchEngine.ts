import type {AssetCatalogEngine} from "../asset-catalog/AssetCatalogEngine";
import type {
  AssetSearchQuery,
  AssetSearchResult,
} from "./AssetSearchTypes";

import {
  calculateSearchScore,
  getSearchTerms,
  matchesSearchFilters,
  sortSearchResults,
} from "./AssetSearchUtils";

export class AssetSearchEngine {
  constructor(private catalog: AssetCatalogEngine) {}

  search(query: AssetSearchQuery = {}): AssetSearchResult {
    const terms = getSearchTerms(query);

    const matched = this.catalog.getAll()
      .filter((asset) => matchesSearchFilters(asset, query))
      .map((asset) => ({
        asset,
        score: calculateSearchScore(asset, terms),
      }))
      .filter((item) =>
        terms.length === 0 || item.score > 0,
      );

    const sorted = sortSearchResults(
      matched,
      query.sort || "relevance",
    );

    const page = Math.max(1, Math.floor(query.page || 1));
    const pageSize = Math.max(
      1,
      Math.min(100, Math.floor(query.pageSize || 20)),
    );

    const start = (page - 1) * pageSize;

    return {
      items: sorted.slice(start, start + pageSize),
      total: sorted.length,
      page,
      pageSize,
      totalPages: Math.ceil(sorted.length / pageSize),
    };
  }

  findById(id: string) {
    return this.catalog.get(id);
  }
}
