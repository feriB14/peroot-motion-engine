import { spawn } from "node:child_process";

export type MediaProbeResult = {
  durationSeconds?: number;
  width?: number;
  height?: number;
  frameRate?: number;
  format?: string;
  audioChannels?: number;
  sampleRate?: number;
};

export type MediaProbeOptions = {
  ffprobePath?: string;
  timeoutMs?: number;
};

export function probeMedia(
  filePath: string,
  options: MediaProbeOptions = {}
): Promise<MediaProbeResult> {
  return new Promise((resolve, reject) => {
    const process = spawn(
      options.ffprobePath ?? "ffprobe",
      [
        "-v", "error",
        "-show_entries",
        "format=duration,format_name:stream=codec_type,width,height,r_frame_rate,channels,sample_rate",
        "-of", "json",
        filePath,
      ],
      { stdio: ["ignore", "pipe", "pipe"] }
    );

    let stdout = "";
    let stderr = "";
    let settled = false;

    const finish = (
      error?: Error,
      result?: MediaProbeResult
    ) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);

      if (error) reject(error);
      else resolve(result ?? {});
    };

    const timer = options.timeoutMs
      ? setTimeout(() => {
          process.kill("SIGTERM");
          finish(new Error("Media probe melewati batas waktu."));
        }, options.timeoutMs)
      : undefined;

    process.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString();
    });

    process.stderr.on("data", (chunk: Buffer) => {
      stderr = (stderr + chunk.toString()).slice(-4000);
    });

    process.on("error", (error) => finish(error));

    process.on("close", (code) => {
      if (code !== 0) {
        finish(new Error(stderr || `ffprobe exit code ${code}`));
        return;
      }

      try {
        const data = JSON.parse(stdout);
        const format = data.format ?? {};
        const streams = data.streams ?? [];

        const video = streams.find(
          (stream: { codec_type?: string }) => stream.codec_type === "video"
        );

        const audio = streams.find(
          (stream: { codec_type?: string }) => stream.codec_type === "audio"
        );

        let frameRate: number | undefined;

        if (video?.r_frame_rate) {
          const [numerator, denominator] =
            String(video.r_frame_rate).split("/").map(Number);

          if (denominator > 0) {
            frameRate = numerator / denominator;
          }
        }

        finish(undefined, {
          durationSeconds: Number.isFinite(Number(format.duration))
            ? Number(format.duration)
            : undefined,
          width: video?.width,
          height: video?.height,
          frameRate,
          format: format.format_name,
          audioChannels: audio?.channels,
          sampleRate: audio?.sample_rate
            ? Number(audio.sample_rate)
            : undefined,
        });
      } catch {
        finish(new Error("Respons ffprobe tidak dapat dibaca."));
      }
    });
  });
}
