
import {
  AssetFilesystemScanner
} from "../asset-scanner/AssetFilesystemScanner";

import {
  AssetWatcherEngine
} from "../asset-watcher/AssetWatcherEngine";

import {
  AssetSyncEngine
} from "../asset-sync/AssetSyncEngine";

import type {
  AssetCatalogEngine
} from "../../src/engines/asset-catalog/AssetCatalogEngine";

import type {
  AssetAutomationConfig,
  AssetAutomationStatus,
  AssetAutomationStartResult
} from "./AssetAutomationTypes";

export class AssetAutomationEngine {
  private scanner = new AssetFilesystemScanner();
  private watcher = new AssetWatcherEngine();
  private sync: AssetSyncEngine;

  private config: AssetAutomationConfig;
  private running = false;
  private initialScanCompleted = false;
  private processedEvents = 0;

  private lastScan?: Awaited<
    ReturnType<AssetFilesystemScanner["scan"]>
  >;

  private lastSync?: Awaited<
    ReturnType<AssetSyncEngine["processBatch"]>
  >;

  private lastError?: string;
  private unsubscribe?: () => void;

  constructor(
    config: AssetAutomationConfig,
    catalog: AssetCatalogEngine
  ) {
    this.config = config;

    this.sync = new AssetSyncEngine(
      config.sync,
      catalog
    );
  }

  async start(): Promise<AssetAutomationStartResult> {
    if (this.running) {
      throw new Error(
        "Asset Automation sudah berjalan."
      );
    }

    let scan;
    let sync;

    if (this.config.initialScan) {
      scan = await this.scanner.scan(
        this.config.scanner
      );

      this.lastScan = scan;

      const inputs = scan.files.map(file => ({
        type: "add" as const,
        path: file.absolutePath
      }));

      sync = await this.sync.processBatch(inputs);
      this.lastSync = sync;

      this.initialScanCompleted = true;
    }

    this.unsubscribe = this.watcher.onChange(
      event => {
        void this.handleChange(event);
      }
    );

    try {
      await this.watcher.start(
        this.config.watcher
      );

      this.running = true;

      return {
        scan,
        sync,
        watcherStarted: true
      };
    } catch (error) {
      this.unsubscribe?.();
      this.unsubscribe = undefined;

      throw error;
    }
  }

  private async handleChange(
    event: {
      type: "add" | "change" | "unlink" | "addDir" | "unlinkDir";
      path: string;
    }
  ): Promise<void> {
    try {
      const result = await this.sync.process({
        type: event.type,
        path: event.path
      });

      this.processedEvents++;

      if (result.action === "failed") {
        this.lastError = result.message;
      }
    } catch (error) {
      this.lastError = error instanceof Error
        ? error.message
        : String(error);
    }
  }

  async stop(): Promise<void> {
    await this.watcher.stop();

    this.unsubscribe?.();
    this.unsubscribe = undefined;

    this.running = false;
  }

  getStatus(): AssetAutomationStatus {
    return {
      running: this.running,
      initialScanCompleted: this.initialScanCompleted,
      lastScan: this.lastScan,
      lastSync: this.lastSync,
      lastError: this.lastError,
      processedEvents: this.processedEvents
    };
  }
}
