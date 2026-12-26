import type {
  ShutdownState,
  ShutdownResult,
  ShutdownTask
} from "./ShutdownTypes";

export class AssetShutdownManager {
  private state: ShutdownState = "running";

  private tasks: Array<{
    name: string;
    handler: ShutdownTask;
  }> = [];

  register(
    name: string,
    handler: ShutdownTask
  ): void {
    if (this.state !== "running") {
      throw new Error(
        "Tidak dapat menambahkan tugas saat shutdown."
      );
    }

    this.tasks.push({
      name,
      handler
    });
  }

  getState(): ShutdownState {
    return this.state;
  }

  async shutdown(): Promise<ShutdownResult> {
    if (this.state === "stopped") {
      return {
        state: "stopped",
        completedTasks: 0,
        failedTasks: 0,
        errors: [],
        finishedAt: new Date().toISOString()
      };
    }

    if (this.state === "stopping") {
      throw new Error("Shutdown sedang berlangsung.");
    }

    this.state = "stopping";

    let completedTasks = 0;
    let failedTasks = 0;

    const errors: string[] = [];

    for (const task of this.tasks) {
      try {
        await task.handler();
        completedTasks += 1;
      } catch (error) {
        failedTasks += 1;

        errors.push(
          `${task.name}: ${
            error instanceof Error
              ? error.message
              : String(error)
          }`
        );
      }
    }

    this.state = "stopped";

    return {
      state: this.state,
      completedTasks,
      failedTasks,
      errors,
      finishedAt: new Date().toISOString()
    };
  }
}
