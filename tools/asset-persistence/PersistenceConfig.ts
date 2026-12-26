import { AssetPersistenceConfig } from "./PersistenceTypes";

export const DEFAULT_PERSISTENCE_CONFIG: AssetPersistenceConfig = {
  rootDirectory: "data/asset-storage",
  manifestFileName: "manifest.json",
  cacheFileName: "cache.json",
  versionFileName: "versions.json",
  prettyPrint: true,
};
