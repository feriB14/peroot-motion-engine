export type AssetSchedulerOptions = {
  intervalMs?: number;
  onTick: () => Promise<void>;
  onError?: (error: Error) => void;
};

export class AssetJobScheduler {
  private timer?: ReturnType<typeof setInterval>;
  private running = false;
  private activeTick = false;

  constructor(private readonly options: AssetSchedulerOptions) {}

  start(): void {
    if (this.running) return;

    this.running = true;
    const interval = Math.max(
      250,
      this.options.intervalMs ?? 1000
    );

    void this.tick();

    this.timer = setInterval(() => {
      void this.tick();
    }, interval);
  }

  stop(): void {
    this.running = false;

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }

  isRunning(): boolean {
    return this.running;
  }

  private async tick(): Promise<void> {
    if (!this.running || this.activeTick) return;

    this.activeTick = true;

    try {
      await this.options.onTick();
    } catch (error) {
      this.options.onError?.(
        error instanceof Error
          ? error
          : new Error(String(error))
      );
    } finally {
      this.activeTick = false;
    }
  }
}
