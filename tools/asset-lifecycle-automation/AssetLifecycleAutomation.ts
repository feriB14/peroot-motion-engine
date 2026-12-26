import type { AssetLifecycleEngine } from "../../src/engines/asset-lifecycle/AssetLifecycleEngine";

import type { LifecycleSchedulerEngine } from "../asset-lifecycle-scheduler/LifecycleSchedulerEngine";

import type {
  AutomationOptions,
  AutomationResult,
  AutomationLog
} from "./AutomationTypes";

import {
  createAutomationLog,
  isScheduleDue
} from "./AutomationUtils";

export class AssetLifecycleAutomation {
  private logs: AutomationLog[] = [];

  constructor(
    private lifecycle: AssetLifecycleEngine,
    private scheduler: LifecycleSchedulerEngine,
    private options: AutomationOptions
  ) {}

  async run(now = Date.now()): Promise<AutomationResult> {
    const dueSchedules = this.scheduler
      .getAll()
      .filter(schedule => isScheduleDue(schedule, now))
      .slice(0, this.options.maxJobsPerRun);

    const currentLogs: AutomationLog[] = [];

    for (const schedule of dueSchedules) {
      try {
        const asset = this.lifecycle.get(schedule.assetId);

        if (!asset) {
          currentLogs.push(
            createAutomationLog(
              schedule,
              "error",
              "Aset tidak ditemukan."
            )
          );
          continue;
        }

        if (this.options.dryRun) {
          currentLogs.push(
            createAutomationLog(
              schedule,
              "skipped",
              "Simulasi: tidak ada perubahan status."
            )
          );
          continue;
        }

        if (schedule.action === "review") {
          currentLogs.push(
            createAutomationLog(
              schedule,
              "success",
              "Aset masuk daftar evaluasi."
            )
          );

          this.scheduler.complete(schedule.id);
          continue;
        }

        if (schedule.action === "archive") {
          this.lifecycle.transition(
            asset.id,
            "archived",
            "Arsip otomatis berdasarkan jadwal."
          );

          this.scheduler.complete(schedule.id);

          currentLogs.push(
            createAutomationLog(
              schedule,
              "success",
              "Status aset diubah menjadi archived."
            )
          );

          continue;
        }

        if (schedule.action === "delete_review") {
          currentLogs.push(
            createAutomationLog(
              schedule,
              "success",
              "Aset masuk daftar peninjauan penghapusan."
            )
          );

          this.scheduler.complete(schedule.id);
        }
      } catch (error) {
        currentLogs.push(
          createAutomationLog(
            schedule,
            "error",
            error instanceof Error
              ? error.message
              : String(error)
          )
        );
      }
    }

    this.logs.push(...currentLogs);

    return {
      processed: currentLogs.length,
      successful: currentLogs.filter(
        log => log.status === "success"
      ).length,
      skipped: currentLogs.filter(
        log => log.status === "skipped"
      ).length,
      errors: currentLogs.filter(
        log => log.status === "error"
      ).length,
      logs: currentLogs
    };
  }

  getLogs(): AutomationLog[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
  }
}
