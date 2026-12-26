import { spawn } from "node:child_process";
import { access } from "node:fs/promises";
import type {
  AudioDecoderConfig,
  DecodedAudio,
} from "./AudioDecoderTypes";

export type FFmpegDecodeOptions = {
  inputFile: string;
  config?: AudioDecoderConfig;
  ffmpegPath?: string;
};

export async function decodeAudioFile(
  options: FFmpegDecodeOptions
): Promise<DecodedAudio> {
  const {
    inputFile,
    config = {
      sampleRate: 44100,
      channels: 1,
      codec: "pcm_s16le",
    },
    ffmpegPath = "ffmpeg",
  } = options;

  await access(inputFile);

  const args = [
    "-v", "error",
    "-i", inputFile,
    "-f", "s16le",
    "-acodec", config.codec,
    "-ac", String(config.channels),
    "-ar", String(config.sampleRate),
    "pipe:1",
  ];

  return new Promise((resolve, reject) => {
    const process = spawn(ffmpegPath, args, {
      stdio: ["ignore", "pipe", "pipe"],
    });

    const chunks: Buffer[] = [];
    let errorOutput = "";

    process.stdout.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
    });

    process.stderr.on("data", (chunk: Buffer) => {
      errorOutput += chunk.toString();
    });

    process.on("error", (error) => {
      reject(
        new Error(
          `Gagal menjalankan FFmpeg: ${error.message}`
        )
      );
    });

    process.on("close", (code) => {
      if (code !== 0) {
        reject(
          new Error(
            `FFmpeg gagal dengan kode ${code}: ${errorOutput}`
          )
        );
        return;
      }

      const pcmBuffer = Buffer.concat(chunks);

      if (pcmBuffer.length % 2 !== 0) {
        reject(new Error("Ukuran data PCM tidak valid."));
        return;
      }

      const totalSamples = pcmBuffer.length / 2;
      const samples = new Float32Array(totalSamples);

      for (let i = 0; i < totalSamples; i++) {
        const value = pcmBuffer.readInt16LE(i * 2);
        samples[i] = value / 32768;
      }

      resolve({
        samples,
        sampleRate: config.sampleRate,
        channels: config.channels,
        totalSamples,
        durationSeconds:
          totalSamples /
          (config.sampleRate * config.channels),
      });
    });
  });
}
