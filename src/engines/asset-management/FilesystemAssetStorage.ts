import { mkdir, writeFile, readFile, unlink } from "node:fs/promises";
import { join, basename, extname } from "node:path";
import type { AssetStorageAdapter } from "./AssetManagementTypes";

export class FilesystemAssetStorage implements AssetStorageAdapter {
  constructor(private readonly rootDirectory: string) {}

  private getSafeId(assetId: string): string {
    const safe = assetId.replace(/[^a-zA-Z0-9_-]/g, "_");
    if (!safe) throw new Error("Asset ID tidak valid.");
    return safe;
  }

  async initialize(): Promise<void> {
    await mkdir(this.rootDirectory, { recursive: true });
  }

  async store(
    assetId: string,
    file: Blob,
    fileName: string
  ): Promise<string> {
    if (file.size <= 0) throw new Error("File kosong.");

    await this.initialize();

    const id = this.getSafeId(assetId);
    const extension = extname(basename(fileName)).slice(0, 16);
    const destination = join(this.rootDirectory, `${id}${extension}`);

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(destination, buffer);

    return destination;
  }

  async read(assetId: string): Promise<Blob | undefined> {
    await this.initialize();

    const id = this.getSafeId(assetId);

    try {
      const files = await import("node:fs/promises").then(
        (fs) => fs.readdir(this.rootDirectory)
      );

      const fileName = files.find(
        (name) => name.startsWith(`${id}.`) || name === id
      );

      if (!fileName) return undefined;

      const data = await readFile(join(this.rootDirectory, fileName));
      return new Blob([data]);
    } catch {
      return undefined;
    }
  }

  async remove(assetId: string): Promise<void> {
    await this.initialize();

    const id = this.getSafeId(assetId);
    const files = await import("node:fs/promises").then(
      (fs) => fs.readdir(this.rootDirectory)
    );

    const matches = files.filter(
      (name) => name.startsWith(`${id}.`) || name === id
    );

    await Promise.all(
      matches.map((name) =>
        unlink(join(this.rootDirectory, name)).catch(() => undefined)
      )
    );
  }
}
