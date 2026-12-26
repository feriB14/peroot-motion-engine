import {
  AssetPersistenceConfig,
  AssetPersistenceData,
} from "./PersistenceTypes";

import {
  AssetPersistenceEngine,
} from "./AssetPersistenceEngine";

export class AssetPersistenceRepository {
  private engine: AssetPersistenceEngine;

  constructor(
    private config: AssetPersistenceConfig,
  ) {
    this.engine = new AssetPersistenceEngine(config);
  }

  saveManifest(data: AssetPersistenceData["manifest"]) {
    return this.engine.save(
      this.config.manifestFileName,
      data,
    );
  }

  loadManifest<ManifestType>() {
    return this.engine.load<ManifestType>(
      this.config.manifestFileName,
    );
  }

  saveCache(data: AssetPersistenceData["cache"]) {
    return this.engine.save(
      this.config.cacheFileName,
      data,
    );
  }

  loadCache() {
    return this.engine.load<AssetPersistenceData["cache"]>(
      this.config.cacheFileName,
    );
  }

  saveVersions(data: AssetPersistenceData["versions"]) {
    return this.engine.save(
      this.config.versionFileName,
      data,
    );
  }

  loadVersions() {
    return this.engine.load<AssetPersistenceData["versions"]>(
      this.config.versionFileName,
    );
  }
}
