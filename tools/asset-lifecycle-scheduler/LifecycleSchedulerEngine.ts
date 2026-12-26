import type {
  LifecycleSchedule,
  SchedulerAsset,
  SchedulerConfig,
  SchedulerResult
} from "./SchedulerTypes";

import {
  createSchedule,
  getDueSchedules,
  getApplicableAction
} from "./SchedulerUtils";

export class LifecycleSchedulerEngine {
  private schedules = new Map<string, LifecycleSchedule>();

  constructor(
    private config: SchedulerConfig
  ) {}

  scheduleAsset(
    asset: SchedulerAsset
  ): LifecycleSchedule | null {
    const applicable = getApplicableAction(
      asset,
      this.config
    );

    if (!applicable) {
      return null;
    }

    const schedule = createSchedule(
      asset,
      applicable.action,
      applicable.days,
      `Evaluasi otomatis untuk status ${asset.status}.`
    );

    this.schedules.set(schedule.id, schedule);

    return schedule;
  }

  scheduleMany(
    assets: SchedulerAsset[]
  ): LifecycleSchedule[] {
    const created: LifecycleSchedule[] = [];

    for (const asset of assets) {
      const schedule = this.scheduleAsset(asset);

      if (schedule) {
        created.push(schedule);
      }
    }

    return created;
  }

  get(id: string): LifecycleSchedule | undefined {
    return this.schedules.get(id);
  }

  getAll(): LifecycleSchedule[] {
    return Array.from(this.schedules.values());
  }

  getDue(now = Date.now()): LifecycleSchedule[] {
    return getDueSchedules(this.getAll(), now);
  }

  complete(id: string): boolean {
    const schedule = this.schedules.get(id);

    if (!schedule) {
      return false;
    }

    schedule.completed = true;

    return true;
  }

  remove(id: string): boolean {
    return this.schedules.delete(id);
  }

  getResult(now = Date.now()): SchedulerResult {
    const schedules = this.getAll();

    return {
      total: schedules.length,
      pending: schedules.filter(s => !s.completed).length,
      due: getDueSchedules(schedules, now).length,
      schedules
    };
  }
}
