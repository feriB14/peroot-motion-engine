import fs from "node:fs/promises";
import path from "node:path";

import type {
  JobHistoryRecord,
  JobHistoryDatabase,
  HistoryFilter
} from "./HistoryTypes";

import {
  filterHistory,
  sortHistoryNewestFirst
} from "./HistoryUtils";

export class AssetJobHistory {
  private records: JobHistoryRecord[] = [];

  add(record: JobHistoryRecord): void {
    this.records.push(record);
  }

  addMany(records: JobHistoryRecord[]): void {
    this.records.push(...records);
  }

  getAll(): JobHistoryRecord[] {
    return sortHistoryNewestFirst(this.records);
  }

  search(filter: HistoryFilter = {}): JobHistoryRecord[] {
    return sortHistoryNewestFirst(
      filterHistory(this.records, filter)
    );
  }

  getByJobId(jobId: string): JobHistoryRecord[] {
    return this.search({ jobId });
  }

  clear(): void {
    this.records = [];
  }

  createDatabase(): JobHistoryDatabase {
    return {
      version: "1.0.0",
      updatedAt: new Date().toISOString(),
      totalRecords: this.records.length,
      records: this.records
    };
  }

  async save(destination: string): Promise<void> {
    const target = path.resolve(destination);
    const temporary = `${target}.tmp`;

    await fs.mkdir(
      path.dirname(target),
      { recursive: true }
    );

    await fs.writeFile(
      temporary,
      JSON.stringify(this.createDatabase(), null, 2),
      "utf8"
    );

    await fs.rename(temporary, target);
  }

  async load(source: string): Promise<void> {
    const content = await fs.readFile(source, "utf8");
    const parsed = JSON.parse(content) as JobHistoryDatabase;

    if (
      parsed.version !== "1.0.0" ||
      !Array.isArray(parsed.records)
    ) {
      throw new Error("Database riwayat pekerjaan tidak valid.");
    }

    this.records = parsed.records;
  }
}
