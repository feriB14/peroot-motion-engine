import type { AutomationOptions } from "./AutomationTypes";

export const AUTOMATION_PRESETS: Record<
  string,
  AutomationOptions
> = {
  safe: {
    dryRun: true,
    maxJobsPerRun: 20
  },

  standard: {
    dryRun: false,
    maxJobsPerRun: 50
  },

  batch: {
    dryRun: false,
    maxJobsPerRun: 200
  }
};
