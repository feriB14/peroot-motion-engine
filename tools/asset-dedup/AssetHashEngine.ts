import fs from "node:fs/promises";
import crypto from "node:crypto";

import type {
  DedupFileInput,
  HashedAsset,
  DedupConfig
} from "./DedupTypes";

import {
  clampConcurrency
} from "./DedupUtils";

export class AssetHashEngine {
  constructor(
    private config: DedupConfig
  ) {}

  async hashFile(
    input: DedupFileInput
  ): Promise<HashedAsset> {
    const stats = await fs.stat(input.path);

    if (!stats.isFile()) {
      throw new Error("Bukan file biasa.");
    }

    const hash = crypto.createHash(
      this.config.algorithm
    );

    await new Promise<void>((resolve, reject) => {
      const stream = require("node:fs")
        .createReadStream(input.path);

      stream.on("data", (chunk: Buffer) => {
        hash.update(chunk);
      });

      stream.on("end", resolve);
      stream.on("error", reject);
    });

    return {
      id: input.id,
      path: input.path,
      sizeBytes: stats.size,
      hash: hash.digest("hex")
    };
  }

  async hashFiles(
    inputs: DedupFileInput[]
  ): Promise<{
    files: HashedAsset[];
    errors: string[];
  }> {
    const files: HashedAsset[] = [];
    const errors: string[] = [];

    const concurrency = clampConcurrency(
      this.config.concurrency
    );

    let index = 0;

    const worker = async () => {
      while (index < inputs.length) {
        const current = inputs[index++];

        if (
          current.sizeBytes !== undefined &&
          current.sizeBytes < this.config.minimumSizeBytes
        ) continue;

        try {
          files.push(await this.hashFile(current));
        } catch (error) {
          errors.push(
            `${current.path}: ${
              error instanceof Error
                ? error.message
                : String(error)
            }`
          );
        }
      }
    };

    await Promise.all(
      Array.from(
        { length: concurrency },
        () => worker()
      )
    );

    return { files, errors };
  }
}
