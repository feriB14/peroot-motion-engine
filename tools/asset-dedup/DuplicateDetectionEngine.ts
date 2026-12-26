import type {
  DedupConfig,
  DedupFileInput,
  DedupResult,
  DuplicateGroup,
  HashedAsset
} from "./DedupTypes";

import { AssetHashEngine } from "./AssetHashEngine";

import {
  calculateReclaimableBytes
} from "./DedupUtils";

export class DuplicateDetectionEngine {
  private hashEngine: AssetHashEngine;

  constructor(config: DedupConfig) {
    this.hashEngine = new AssetHashEngine(config);
  }

  async detect(
    inputs: DedupFileInput[]
  ): Promise<DedupResult> {
    const result = await this.hashEngine.hashFiles(inputs);

    const grouped = new Map<
      string,
      HashedAsset[]
    >();

    for (const file of result.files) {
      const group = grouped.get(file.hash) ?? [];
      group.push(file);
      grouped.set(file.hash, group);
    }

    const groups: DuplicateGroup[] = [];

    for (const [hash, files] of grouped) {
      if (files.length < 2) continue;

      groups.push({
        hash,
        files,
        duplicateCount: files.length - 1,
        reclaimableBytes: calculateReclaimableBytes(
          files.map(file => file.sizeBytes)
        )
      });
    }

    const totalBytes = result.files.reduce(
      (sum, file) => sum + file.sizeBytes,
      0
    );

    const duplicateFiles = groups.reduce(
      (sum, group) => sum + group.duplicateCount,
      0
    );

    const reclaimableBytes = groups.reduce(
      (sum, group) => sum + group.reclaimableBytes,
      0
    );

    return {
      totalFiles: result.files.length,
      uniqueFiles: result.files.length - duplicateFiles,
      duplicateFiles,
      totalBytes,
      reclaimableBytes,
      groups,
      errors: result.errors
    };
  }
}
