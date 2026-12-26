import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";

export type ThumbnailOptions = {
  ffmpegPath?: string;
  timestampSeconds?: number;
  width?: number;
  height?: number;
  timeoutMs?: number;
};

export function generateMediaThumbnail(
  inputPath: string,
  outputPath: string,
  options: ThumbnailOptions = {}
): Promise<void> {
  return new Promise((resolve, reject) => {
    const width = Math.max(1, options.width ?? 480);
    const height = Math.max(1, options.height ?? 270);
    const timestamp = Math.max(0, options.timestampSeconds ?? 1);

    void mkdir(dirname(outputPath), { recursive: true })
      .then(() => {
        const child = spawn(
          options.ffmpegPath ?? "ffmpeg",
          [
            "-y",
            "-ss", String(timestamp),
            "-i", inputPath,
            "-frames:v", "1",
            "-vf",
            `scale=${width}:${height}:force_original_aspect_ratio=decrease`,
            "-q:v", "3",
            outputPath,
          ],
          { stdio: ["ignore", "ignore", "pipe"] }
        );

        let stderr = "";
        let settled = false;

        const finish = (error?: Error) => {
          if (settled) return;
          settled = true;
          if (timer) clearTimeout(timer);
          if (error) reject(error);
          else resolve();
        };

        const timer = options.timeoutMs
          ? setTimeout(() => {
              child.kill("SIGTERM");
              finish(new Error("Pembuatan thumbnail timeout."));
            }, options.timeoutMs)
          : undefined;

        child.stderr.on("data", (chunk: Buffer) => {
          stderr = (stderr + chunk.toString()).slice(-4000);
        });

        child.on("error", finish);

        child.on("close", (code) => {
          if (code === 0) finish();
          else finish(new Error(stderr || `FFmpeg exit code ${code}`));
        });
      })
      .catch(reject);
  });
}
