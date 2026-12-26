import fs from "node:fs/promises";
import path from "node:path";

import type {
  RecoveryAsset,
  RecoveryStatus,
  RecoveryHistory,
  RecoverySearchOptions,
  RecoveryCatalog,
  RecoverySummary
} from "./RecoveryTypes";

export class RecoveryCatalogEngine {
  private assets = new Map<string, RecoveryAsset>();

  constructor(
    private maxHistoryPerAsset = 100
  ) {}

  register(
    input: Omit<
      RecoveryAsset,
      "createdAt" | "updatedAt" | "history"
    >
  ): RecoveryAsset {
    const now = new Date().toISOString();

    const existing = this.assets.get(input.id);

    const asset: RecoveryAsset = {
      ...input,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
      history: existing?.history ?? []
    };

    this.addHistory(
      asset,
      "registered",
      "Aset dimasukkan ke katalog recovery."
    );

    this.assets.set(asset.id, asset);

    return asset;
  }

  updateStatus(
    id: string,
    status: RecoveryStatus,
    details?: string
  ): RecoveryAsset {
    const asset = this.requireAsset(id);

    asset.status = status;
    asset.updatedAt = new Date().toISOString();

    this.addHistory(
      asset,
      `status_${status}`,
      details
    );

    return asset;
  }

  updatePath(
    id: string,
    currentPath: string,
    details?: string
  ): RecoveryAsset {
    const asset = this.requireAsset(id);

    asset.currentPath = currentPath;
    asset.updatedAt = new Date().toISOString();

    this.addHistory(
      asset,
      "path_updated",
      details
    );

    return asset;
  }

  updateChecksum(
    id: string,
    checksum: string
  ): RecoveryAsset {
    const asset = this.requireAsset(id);

    asset.checksum = checksum;
    asset.updatedAt = new Date().toISOString();

    this.addHistory(
      asset,
      "checksum_updated"
    );

    return asset;
  }

  addHistory(
    asset: RecoveryAsset,
    action: string,
    details?: string
  ): void {
    const entry: RecoveryHistory = {
      action,
      timestamp: new Date().toISOString(),
      details
    };

    asset.history.push(entry);

    if (asset.history.length > this.maxHistoryPerAsset) {
      asset.history.splice(
        0,
        asset.history.length - this.maxHistoryPerAsset
      );
    }
  }

  get(id: string): RecoveryAsset | undefined {
    return this.assets.get(id);
  }

  getAll(): RecoveryAsset[] {
    return Array.from(this.assets.values());
  }

  search(
    options: RecoverySearchOptions = {}
  ): RecoveryAsset[] {
    const query = options.query?.toLowerCase().trim();

    return this.getAll().filter(asset => {
      const matchesQuery = !query ||
        asset.id.toLowerCase().includes(query) ||
        asset.name.toLowerCase().includes(query) ||
        asset.currentPath.toLowerCase().includes(query) ||
        asset.originalPath.toLowerCase().includes(query);

      const matchesStatus = !options.status ||
        asset.status === options.status;

      return matchesQuery && matchesStatus;
    });
  }

  remove(id: string): boolean {
    return this.assets.delete(id);
  }

  getSummary(): RecoverySummary {
    const assets = this.getAll();

    return {
      total: assets.length,
      active: assets.filter(a => a.status === "active").length,
      quarantined: assets.filter(a => a.status === "quarantined").length,
      restored: assets.filter(a => a.status === "restored").length,
      archived: assets.filter(a => a.status === "archived").length
    };
  }

  createCatalog(): RecoveryCatalog {
    return {
      version: "1.0.0",
      updatedAt: new Date().toISOString(),
      assets: this.getAll()
    };
  }

  loadCatalog(catalog: RecoveryCatalog): void {
    if (
      catalog.version !== "1.0.0" ||
      !Array.isArray(catalog.assets)
    ) {
      throw new Error("Katalog recovery tidak valid.");
    }

    this.assets.clear();

    for (const asset of catalog.assets) {
      this.assets.set(asset.id, asset);
    }
  }

  async save(destination: string): Promise<void> {
    const target = path.resolve(destination);

    await fs.mkdir(
      path.dirname(target),
      { recursive: true }
    );

    const temporary = `${target}.tmp`;

    await fs.writeFile(
      temporary,
      JSON.stringify(this.createCatalog(), null, 2),
      "utf8"
    );

    await fs.rename(temporary, target);
  }

  async load(source: string): Promise<void> {
    const content = await fs.readFile(source, "utf8");
    const catalog = JSON.parse(content) as RecoveryCatalog;

    this.loadCatalog(catalog);
  }

  private requireAsset(id: string): RecoveryAsset {
    const asset = this.assets.get(id);

    if (!asset) {
      throw new Error(`Aset tidak ditemukan: ${id}`);
    }

    return asset;
  }
}
