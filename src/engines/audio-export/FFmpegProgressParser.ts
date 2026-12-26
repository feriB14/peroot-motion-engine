export type FFmpegProgress = {
  frame?: number;
  fps?: number;
  speed?: string;
  currentTimeSeconds: number;
  percent: number;
  status: "continue" | "end";
};

export class FFmpegProgressParser {
  private buffer = "";
  private values: Record<string, string> = {};

  constructor(private readonly durationSeconds: number) {}

  push(chunk: string): FFmpegProgress[] {
    this.buffer += chunk;
    const lines = this.buffer.split(/\r?\n/);
    this.buffer = lines.pop() ?? "";

    const results: FFmpegProgress[] = [];

    for (const line of lines) {
      const separator = line.indexOf("=");
      if (separator < 1) continue;

      const key = line.slice(0, separator).trim();
      const value = line.slice(separator + 1).trim();
      this.values[key] = value;

      if (key !== "progress") continue;

      const currentTimeSeconds = this.readTime();
      const percent =
        this.durationSeconds > 0
          ? Math.min(100, Math.max(0, (currentTimeSeconds / this.durationSeconds) * 100))
          : 0;

      results.push({
        frame: this.number("frame"),
        fps: this.number("fps"),
        speed: this.values.speed,
        currentTimeSeconds,
        percent: value === "end" ? 100 : percent,
        status: value === "end" ? "end" : "continue",
      });

      this.values = {};
    }

    return results;
  }

  private number(key: string): number | undefined {
    const value = Number(this.values[key]);
    return Number.isFinite(value) ? value : undefined;
  }

  private readTime(): number {
    const timestamp = this.values.out_time;
    if (timestamp) {
      const parts = timestamp.split(":");
      if (parts.length === 3) {
        const seconds =
          Number(parts[0]) * 3600 +
          Number(parts[1]) * 60 +
          Number(parts[2]);
        if (Number.isFinite(seconds)) return seconds;
      }
    }

    const microseconds = Number(
      this.values.out_time_us ?? this.values.out_time_ms
    );

    return Number.isFinite(microseconds) ? microseconds / 1_000_000 : 0;
  }
}
