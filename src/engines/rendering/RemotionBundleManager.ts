import { resolve } from "node:path";

export type RemotionBundleOptions = {
  entryPoint?: string;
  outDir?: string;
  onProgress?: (progress: number) => void;
};

export type RemotionBundleResult = {
  serveUrl: string;
  entryPoint: string;
  bundledAt: number;
};

export class RemotionBundleManager {
  private cache = new Map<string, RemotionBundleResult>();
  private pending = new Map<string, Promise<RemotionBundleResult>>();

  async prepare(
    options: RemotionBundleOptions = {}
  ): Promise<RemotionBundleResult> {
    const entryPoint = resolve(options.entryPoint ?? "src/index.ts");
    const outDir = options.outDir ? resolve(options.outDir) : undefined;
    const cacheKey = `${entryPoint}|${outDir ?? "default"}`;

    const cached = this.cache.get(cacheKey);
    if (cached) return cached;

    const active = this.pending.get(cacheKey);
    if (active) return active;

    const task = this.createBundle(entryPoint, outDir, options.onProgress);

    this.pending.set(cacheKey, task);

    try {
      const result = await task;
      this.cache.set(cacheKey, result);
      return result;
    } finally {
      this.pending.delete(cacheKey);
    }
  }

  private async createBundle(
    entryPoint: string,
    outDir?: string,
    onProgress?: (progress: number) => void
  ): Promise<RemotionBundleResult> {
    const bundler = await import("@remotion/bundler");

    const serveUrl = await bundler.bundle({
      entryPoint,
      ...(outDir ? { outDir } : {}),
      onProgress: (progress) => {
        onProgress?.(Number(progress));
      },
    });

    return {
      serveUrl,
      entryPoint,
      bundledAt: Date.now(),
    };
  }

  getCached(entryPoint = "src/index.ts", outDir?: string) {
    const key = `${resolve(entryPoint)}|${
      outDir ? resolve(outDir) : "default"
    }`;

    return this.cache.get(key);
  }

  clearCache(): void {
    this.cache.clear();
  }

  getCacheSize(): number {
    return this.cache.size;
  }

  isBundling(): boolean {
    return this.pending.size > 0;
  }
}
