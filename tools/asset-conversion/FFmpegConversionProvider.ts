import {spawn} from "node:child_process";
import type {
  ConversionConfig,
  ConversionProvider,
  ConversionRequest,
  ConversionResult,
} from "./ConversionTypes";

import {
  isValidConversion,
  normalizeQuality,
} from "./ConversionUtils";

export class FFmpegConversionProvider implements ConversionProvider {
  readonly id = "ffmpeg";

  constructor(private config: ConversionConfig = {}) {}

  supports(request: ConversionRequest): boolean {
    return isValidConversion(request);
  }

  async convert(
    request: ConversionRequest,
  ): Promise<ConversionResult> {
    const baseResult = {
      inputPath: request.inputPath,
      outputPath: request.outputPath,
      mediaType: request.mediaType,
      inputFormat: request.inputFormat,
      outputFormat: request.outputFormat,
    };

    if (!this.supports(request)) {
      return {
        ...baseResult,
        success: false,
        error: "Invalid or unsupported conversion request.",
      };
    }

    const quality = normalizeQuality(
      request.quality,
      this.config.defaultQuality ?? 85,
    );

    const args = [
      "-y",
      "-i",
      request.inputPath,
    ];

    if (request.mediaType === "image") {
      if (request.outputFormat === "jpg") {
        args.push("-q:v", String(Math.max(2, Math.round((100 - quality) / 5))));
      }

      if (request.outputFormat === "webp") {
        args.push("-quality", String(quality));
      }
    }

    if (request.mediaType === "audio") {
      if (request.outputFormat === "mp3") {
        args.push("-b:a", `${quality}k`);
      }

      if (request.outputFormat === "ogg") {
        args.push("-b:a", `${quality}k`);
      }
    }

    if (request.mediaType === "video") {
      args.push("-c:v", "libx264", "-crf", String(
        Math.max(18, Math.min(35, Math.round((100 - quality) / 3 + 18))),
      ));

      if (request.outputFormat === "webm") {
        args.push("-c:v", "libvpx-vp9");
      }
    }

    args.push(request.outputPath);

    return new Promise((resolve) => {
      const process = spawn(
        this.config.ffmpegPath || "ffmpeg",
        args,
        {stdio: ["ignore", "ignore", "pipe"]},
      );

      let errorOutput = "";
      let settled = false;

      const finish = (result: ConversionResult) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        resolve(result);
      };

      const timeout = setTimeout(() => {
        process.kill("SIGTERM");

        finish({
          ...baseResult,
          success: false,
          error: "FFmpeg conversion timed out.",
        });
      }, this.config.timeoutMs ?? 120000);

      process.stderr.on("data", (chunk: Buffer) => {
        errorOutput += chunk.toString();
      });

      process.on("error", (error) => {
        finish({
          ...baseResult,
          success: false,
          error: error.message,
        });
      });

      process.on("close", (code) => {
        finish({
          ...baseResult,
          success: code === 0,
          error: code === 0
            ? undefined
            : errorOutput.slice(-2000) || `FFmpeg exited with code ${code}.`,
        });
      });
    });
  }
}
