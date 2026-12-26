import type {
  AssetFileEntry,
  AssetScanResult,
  AssetScannerSummary
} from "./AssetScannerTypes";

export class AssetScannerIndex {
  private entries = new Map<string, AssetFileEntry>();

  build(result: AssetScanResult): void {
    this.entries.clear();

    for (const file of result.files) {
      this.entries.set(file.absolutePath, file);
    }
  }

  upsert(file: AssetFileEntry): void {
    this.entries.set(file.absolutePath, file);
  }

  remove(absolutePath: string): boolean {
    return this.entries.delete(absolutePath);
  }

  get(absolutePath: string): AssetFileEntry | undefined {
    return this.entries.get(absolutePath);
  }

  getAll(): AssetFileEntry[] {
    return Array.from(this.entries.values());
  }

  findByMediaType(
    mediaType: AssetFileEntry["mediaType"]
  ): AssetFileEntry[] {
    return this.getAll().filter(
      file => file.mediaType === mediaType
    );
  }

  findByName(query: string): AssetFileEntry[] {
    const search = query.toLowerCase();

    return this.getAll().filter(file =>
      file.filename.toLowerCase().includes(search)
    );
  }

  summarize(): AssetScannerSummary {
    const files = this.getAll();

    return {
      totalFiles: files.length,
      totalBytes: files.reduce(
        (sum, file) => sum + file.sizeBytes,
        0
      ),
      images: files.filter(
        file => file.mediaType === "image"
      ).length,
      audio: files.filter(
        file => file.mediaType === "audio"
      ).length,
      videos: files.filter(
        file => file.mediaType === "video"
      ).length,
      unknown: files.filter(
        file => file.mediaType === "unknown"
      ).length
    };
  }

  clear(): void {
    this.entries.clear();
  }
}
