import type {
  AudioSpectrumPipelineConfig,
  AudioSpectrumPipelineResult,
} from "./AudioSpectrumPipeline";

import { analyzeWavBuffer } from "./AudioSpectrumPipeline";

export type AudioSpectrumCacheEntry = {
  key: string;
  sourceHash: string;
  config: AudioSpectrumPipelineConfig;
  result: AudioSpectrumPipelineResult;
  createdAt: number;
};

export type AudioSpectrumCacheSnapshot = {
  version: 1;
  entries: AudioSpectrumCacheEntry[];
};

const hashBuffer = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer);

  let hash = 2166136261;

  for (let i = 0; i < bytes.length; i++) {
    hash ^= bytes[i];
    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0).toString(16).padStart(8, "0");
};

const createCacheKey = (
  sourceHash: string,
  config: AudioSpectrumPipelineConfig
): string => {
  const normalizedConfig = {
    fps: config.fps,
    fftSize: config.fftSize ?? 1024,
    barCount: config.barCount ?? 64,
    minFrequency: config.minFrequency ?? 30,
    maxFrequency: config.maxFrequency ?? 16000,
    minDecibels: config.minDecibels ?? -80,
    maxDecibels: config.maxDecibels ?? -10,
  };

  return `${sourceHash}:${JSON.stringify(normalizedConfig)}`;
};

export class AudioSpectrumCache {
  private entries = new Map<string, AudioSpectrumCacheEntry>();

  analyze(
    buffer: ArrayBuffer,
    config: AudioSpectrumPipelineConfig
  ): AudioSpectrumPipelineResult {
    const sourceHash = hashBuffer(buffer);
    const key = createCacheKey(sourceHash, config);

    const cached = this.entries.get(key);

    if (cached) {
      return cached.result;
    }

    const result = analyzeWavBuffer(buffer, config);

    this.entries.set(key, {
      key,
      sourceHash,
      config: { ...config },
      result,
      createdAt: Date.now(),
    });

    return result;
  }

  get(
    buffer: ArrayBuffer,
    config: AudioSpectrumPipelineConfig
  ): AudioSpectrumPipelineResult | undefined {
    const sourceHash = hashBuffer(buffer);
    const key = createCacheKey(sourceHash, config);

    return this.entries.get(key)?.result;
  }

  has(
    buffer: ArrayBuffer,
    config: AudioSpectrumPipelineConfig
  ): boolean {
    const sourceHash = hashBuffer(buffer);
    const key = createCacheKey(sourceHash, config);

    return this.entries.has(key);
  }

  delete(
    buffer: ArrayBuffer,
    config: AudioSpectrumPipelineConfig
  ): boolean {
    const sourceHash = hashBuffer(buffer);
    const key = createCacheKey(sourceHash, config);

    return this.entries.delete(key);
  }

  clear(): void {
    this.entries.clear();
  }

  get size(): number {
    return this.entries.size;
  }

  exportSnapshot(): AudioSpectrumCacheSnapshot {
    return {
      version: 1,
      entries: Array.from(this.entries.values()),
    };
  }

  importSnapshot(snapshot: AudioSpectrumCacheSnapshot): void {
    if (
      snapshot.version !== 1 ||
      !Array.isArray(snapshot.entries)
    ) {
      throw new Error("Format Audio Spectrum Cache tidak valid.");
    }

    for (const entry of snapshot.entries) {
      if (
        !entry ||
        typeof entry.key !== "string" ||
        typeof entry.sourceHash !== "string" ||
        !entry.config ||
        !entry.result ||
        !Array.isArray(entry.result.spectrumFrames)
      ) {
        throw new Error("Data cache audio tidak valid.");
      }

      const expectedKey = createCacheKey(
        entry.sourceHash,
        entry.config
      );

      if (entry.key !== expectedKey) {
        throw new Error("Kunci cache audio tidak cocok.");
      }

      this.entries.set(entry.key, entry);
    }
  }
}

export const audioSpectrumCache = new AudioSpectrumCache();
