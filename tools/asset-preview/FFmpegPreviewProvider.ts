import {spawn} from "node:child_process";

import type {
  PreviewConfig,
  PreviewRequest,
  PreviewResult,
} from "./PreviewTypes";

import {
  createThumbnailFilter,
  getPreviewDimensions,
  validatePreviewRequest,
} from "./PreviewUtils";

export class FFmpegPreviewProvider {
  readonly id = "ffmpeg-preview";

  constructor(private config: PreviewConfig = {}) {}

  async generate(request: PreviewRequest): Promise<PreviewResult> {
    const base = {
      inputPath: request.inputPath,
      outputPath: request.outputPath,
      mediaType: request.mediaType,
    };

    const validationError = validatePreviewRequest(request);

    if (validationError) {
      return {
        ...base,
        success: false,
        error: validationError,
      };
    }

    const dimensions = getPreviewDimensions(
      request.width ?? this.config.defaultWidth ?? 320,
      request.height ?? this.config.defaultHeight ?? 180,
    );

    const args = ["-y"];

    if (request.mediaType === "video") {
      args.push(
        "-ss",
        String(request.timestampSeconds ?? 1),
        "-i",
        request.inputPath,
        "-frames:v",
        "1",
        "-vf",
        createThumbnailFilter(dimensions.width, dimensions.height),
      );
    } else if (request.mediaType === "image") {
      args.push(
        "-i",
        request.inputPath,
        "-frames:v",
        "1",
        "-vf",
        createThumbnailFilter(dimensions.width, dimensions.height),
      );
    } else {
      args.push(
        "-i",
        request.inputPath,
        "-t",
        String(request.waveformDurationSeconds ?? 30),
        "-filter_complex",
        `showwavespic=s=${dimensions.width}x${dimensions.height}:colors=0x35B8FF`,
        "-frames:v",
        "1",
      );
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

      const finish = (result: PreviewResult) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        resolve(result);
      };

      const timeout = setTimeout(() => {
        process.kill("SIGTERM");

        finish({
          ...base,
          success: false,
          error: "Preview generation timed out.",
        });
      }, this.config.timeoutMs ?? 60000);

      process.stderr.on("data", (chunk: Buffer) => {
        errorOutput += chunk.toString();
      });

      process.on("error", (error) => {
        finish({
          ...base,
          success: false,
          error: error.message,
        });
      });

      process.on("close", (code) => {
        finish({
          ...base,
          success: code === 0,
          error: code === 0
            ? undefined
            : errorOutput.slice(-2000) ||
              `FFmpeg exited with code ${code}.`,
        });
      });
    });
  }
}
