import type {
  AssetFileInput,
  AssetImportOptions,
  AssetImportResult,
  ManagedAssetMetadata,
} from "./AssetManagementTypes";
import { validateAssetImport } from "./AssetImportValidator";
import { createAssetMetadata } from "./AssetMetadataFactory";
import { AssetCatalogManager } from "./AssetCatalogManager";

export type AssetImportItem = {
  file: File;
  checksum?: string;
  tags?: string[];
};

export class AssetImportPipeline {
  constructor(
    private readonly catalog: AssetCatalogManager,
    private readonly options: AssetImportOptions = {}
  ) {}

  async importFiles(items: AssetImportItem[]): Promise<AssetImportResult> {
    const imported: ManagedAssetMetadata[] = [];
    const skipped: string[] = [];
    const errors: string[] = [];

    for (const item of items) {
      const file = item.file;

      const input: AssetFileInput = {
        name: file.name,
        type: file.type,
        size: file.size,
        lastModified: file.lastModified,
      };

      const validation = validateAssetImport(input, this.options);

      if (validation.length) {
        errors.push(`${file.name}: ${validation.join(" ")}`);
        continue;
      }

      const duplicate = item.checksum
        ? this.catalog.findDuplicate(item.checksum)
        : undefined;

      if (duplicate) {
        const policy = this.options.duplicatePolicy ?? "skip";

        if (policy === "skip") {
          skipped.push(file.name);
          continue;
        }

        if (policy === "replace") {
          this.catalog.update(duplicate.id, {
            name: file.name,
            sizeBytes: file.size,
            mimeType: file.type,
            lastModified: file.lastModified,
            status: "pending",
            error: undefined,
          });

          const updated = this.catalog.get(duplicate.id);
          if (updated) imported.push(updated);
          continue;
        }
      }

      const metadata = createAssetMetadata(input, {
        checksum: item.checksum,
        tags: item.tags,
      });

      this.catalog.add(metadata);
      imported.push(metadata);
    }

    return { imported, skipped, errors };
  }
}
