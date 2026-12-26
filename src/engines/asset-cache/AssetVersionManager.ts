import {
  AssetVersion,
  AssetVersionHistory,
} from "./AssetCacheTypes";

import {
  getNextAssetVersion,
  createCacheTimestamp,
} from "./AssetCacheUtils";

export class AssetVersionManager {
  private histories = new Map<string, AssetVersionHistory>();

  addVersion(
    assetId: string,
    prompt: string,
    hash: string,
    filePath: string,
  ): AssetVersion {
    const history = this.histories.get(assetId);

    const version = getNextAssetVersion(
      history?.currentVersion ?? 0,
    );

    const entry: AssetVersion = {
      assetId,
      version,
      prompt,
      hash,
      filePath,
      createdAt: createCacheTimestamp(),
    };

    const versions = [
      ...(history?.versions ?? []),
      entry,
    ];

    this.histories.set(assetId, {
      assetId,
      versions,
      currentVersion: version,
    });

    return entry;
  }

  getHistory(
    assetId: string,
  ): AssetVersionHistory | undefined {
    return this.histories.get(assetId);
  }

  getCurrentVersion(
    assetId: string,
  ): AssetVersion | undefined {
    const history = this.histories.get(assetId);

    return history?.versions.at(-1);
  }

  removeHistory(assetId: string): boolean {
    return this.histories.delete(assetId);
  }

  getAllHistories(): AssetVersionHistory[] {
    return Array.from(this.histories.values());
  }

  clear(): void {
    this.histories.clear();
  }
}

export const assetVersionManager =
  new AssetVersionManager();
