import { AssetWatcherEngine } from "./AssetWatcherEngine";
import { ASSET_WATCHER_PRESETS } from "./AssetWatcherPresets";

export function createPublicAssetWatcher() {
  const watcher = new AssetWatcherEngine();

  const config = {
    ...ASSET_WATCHER_PRESETS.publicAssets
  };

  return {
    watcher,
    config
  };
}
