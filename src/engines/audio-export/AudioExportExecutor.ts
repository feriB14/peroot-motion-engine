import { spawn } from "node:child_process";
import { stat } from "node:fs/promises";
import type { ChildProcessWithoutNullStreams } from "node:child_process";
import type { AudioExportPlan } from "./AudioExportTypes";
import {
  FFmpegProgressParser,
  type FFmpegProgress,
} from "./FFmpegProgressParser";

export type AudioExportExecutorOptions = {
  ffmpegPath?: string;
  signal?: AbortSignal;
  timeoutMs?: number;
  onProgress?: (progress: FFmpegProgress) => void;
  onLog?: (line: string) => void;
};

export type AudioExportExecutionReport = {
  success: boolean;
  cancelled: boolean;
  outputPath: string;
  exitCode: number | null;
  durationMs: number;
  outputBytes: number;
  error?: string;
  stderr: string;
};

export function executeAudioExport(
  plan: AudioExportPlan,
  options: AudioExportExecutorOptions = {}
): Promise<AudioExportExecutionReport> {
  const startedAt = Date.now();
  const outputPath = plan.outputPath;
  const ffmpegPath = options.ffmpegPath ?? "ffmpeg";
  const durationSeconds = Number(plan.manifest.durationSeconds) || 0;

  return new Promise((resolve) => {
    let child: ChildProcessWithoutNullStreams | undefined;
    let settled = false;
    let cancelled = false;
    let terminationReason: string | undefined;
    let stderr = "";
    let outputBytes = 0;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let forceKill: ReturnType<typeof setTimeout> | undefined;

    const parser = new FFmpegProgressParser(durationSeconds);

    const finish = async (
      exitCode: number | null,
      error?: string
    ) => {
      if (settled) return;
      settled = true;

      if (timeout) clearTimeout(timeout);
      if (forceKill) clearTimeout(forceKill);
      options.signal?.removeEventListener("abort", abort);

      if (!error && exitCode === 0) {
        try {
          const file = await stat(outputPath);
          outputBytes = file.size;
          if (!file.isFile() || file.size <= 0) {
            error = "FFmpeg selesai tetapi file output kosong atau tidak valid.";
          }
        } catch {
          error = "FFmpeg selesai tetapi file output tidak ditemukan.";
        }
      }

      resolve({
        success: !error && exitCode === 0 && !cancelled,
        cancelled,
        outputPath,
        exitCode,
        durationMs: Date.now() - startedAt,
        outputBytes,
        error,
        stderr,
      });
    };

    const stopProcess = (reason: string, isCancelled: boolean) => {
      if (settled) return;

      cancelled = isCancelled;
      terminationReason = reason;

      if (!child || child.exitCode !== null) {
        void finish(child?.exitCode ?? null, reason);
        return;
      }

      child.kill("SIGTERM");
      forceKill = setTimeout(() => {
        if (child && child.exitCode === null) {
          child.kill("SIGKILL");
        }
      }, 2000);
    };

    const abort = () => stopProcess("Ekspor dibatalkan.", true);

    if (options.signal?.aborted) {
      cancelled = true;
      void finish(null, "Ekspor dibatalkan sebelum dimulai.");
      return;
    }

    try {
      const args = [
        "-progress", "pipe:1",
        "-nostats",
        ...plan.arguments,
      ];

      const process = spawn(ffmpegPath, args, {
        stdio: ["pipe", "pipe", "pipe"],
      });

      child = process;
      options.signal?.addEventListener("abort", abort, { once: true });

      if (options.timeoutMs && options.timeoutMs > 0) {
        timeout = setTimeout(
          () => stopProcess("Ekspor melewati batas waktu.", false),
          options.timeoutMs
        );
      }

      process.stdout.on("data", (data: Buffer) => {
        const updates = parser.push(data.toString());
        for (const progress of updates) {
          options.onProgress?.(progress);
        }
      });

      process.stderr.on("data", (data: Buffer) => {
        const chunk = data.toString();
        stderr = (stderr + chunk).slice(-16000);
        options.onLog?.(chunk);
      });

      process.on("error", (error) => {
        void finish(null, `Gagal menjalankan FFmpeg: ${error.message}`);
      });

      process.on("close", (code) => {
        if (terminationReason) {
          void finish(code, terminationReason);
        } else if (code !== 0) {
          void finish(code, `FFmpeg berhenti dengan kode ${code}.`);
        } else {
          void finish(code);
        }
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : String(error);
      void finish(null, message);
    }
  });
}
