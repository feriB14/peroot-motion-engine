import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import { dirname } from "node:path";
import type { ManagedAssetMetadata } from "./AssetManagementTypes";
import { AssetCatalogManager } from "./AssetCatalogManager";

type CatalogSnapshot = {
  version: 1;
  updatedAt: number;
  assets: ManagedAssetMetadata[];
};

export class AssetCatalogPersistence {
  constructor(private readonly filePath: string) {}

  async save(catalog: AssetCatalogManager): Promise<void> {
    await mkdir(dirname(this.filePath), { recursive: true });

    const snapshot: CatalogSnapshot = {
      version: 1,
      updatedAt: Date.now(),
      assets: catalog.list(),
    };

    const temporaryPath = `${this.filePath}.tmp`;

    await writeFile(
      temporaryPath,
      JSON.stringify(snapshot, null, 2),
      "utf8"
    );

    await rename(temporaryPath, this.filePath);
  }

  async load(): Promise<AssetCatalogManager> {
    const catalog = new AssetCatalogManager();

    try {
      const content = await readFile(this.filePath, "utf8");
      const snapshot = JSON.parse(content) as CatalogSnapshot;

      if (
        snapshot.version !== 1 ||
        !Array.isArray(snapshot.assets)
      ) {
        throw new Error("Format katalog aset tidak dikenali.");
      }

      for (const asset of snapshot.assets) {
        if (
          asset &&
          typeof asset.id === "string" &&
          typeof asset.name === "string"
        ) {
          catalog.add(asset);
        }
      }
    } catch (error) {
      const code = (error as NodeJS.ErrnoException).code;
      if (code !== "ENOENT") throw error;
    }

    return catalog;
  }
}
