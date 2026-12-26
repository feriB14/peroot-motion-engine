import path from "node:path";
import chokidar, {
  type FSWatcher
} from "chokidar";

import type {
  AssetChangeEvent,
  AssetChangeListener,
  AssetWatcherConfig,
  AssetWatcherStatus
} from "./AssetWatcherTypes";

import {
  createAssetChangeEvent,
  isSupportedChange
} from "./AssetWatcherUtils";

export class AssetWatcherEngine {
  private watcher?: FSWatcher;
  private listeners = new Set<AssetChangeListener>();
  private running = false;
  private eventCount = 0;
  private lastEvent?: AssetChangeEvent;
  private watchedDirectories: string[] = [];

  async start(
    config: AssetWatcherConfig
  ): Promise<void> {
    if (this.running) {
      await this.stop();
    }

    if (!config.directories.length) {
      throw new Error(
        "Minimal satu direktori harus ditentukan."
      );
    }

    this.watchedDirectories = config.directories.map(
      directory => path.resolve(directory)
    );

    this.watcher = chokidar.watch(
      this.watchedDirectories,
      {
        ignored: config.ignored ?? [
          "**/node_modules/**",
          "**/.git/**"
        ],
        ignoreInitial: config.ignoreInitial ?? true,
        awaitWriteFinish: config.awaitWriteFinish
          ? {
              stabilityThreshold: 1000,
              pollInterval: 100
            }
          : false,
        persistent: true
      }
    );

    this.watcher.on("all", (type, filePath) => {
      if (!isSupportedChange(type)) return;

      const event = createAssetChangeEvent(
        type,
        filePath
      );

      this.eventCount++;
      this.lastEvent = event;

      for (const listener of this.listeners) {
        try {
          listener(event);
        } catch (error) {
          console.error(
            "Asset watcher listener error:",
            error
          );
        }
      }
    });

    await new Promise<void>((resolve, reject) => {
      this.watcher!.once("ready", resolve);
      this.watcher!.once("error", reject);
    });

    this.running = true;
  }

  onChange(
    listener: AssetChangeListener
  ): () => void {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  }

  async stop(): Promise<void> {
    if (this.watcher) {
      await this.watcher.close();
      this.watcher = undefined;
    }

    this.running = false;
    this.watchedDirectories = [];
  }

  getStatus(): AssetWatcherStatus {
    return {
      running: this.running,
      watchedDirectories: [
        ...this.watchedDirectories
      ],
      eventCount: this.eventCount,
      lastEvent: this.lastEvent
    };
  }

  clearListeners(): void {
    this.listeners.clear();
  }
}
