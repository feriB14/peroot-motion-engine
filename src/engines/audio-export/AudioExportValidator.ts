import type {
  AudioExportConfig,
  AudioExportTrack,
} from "./AudioExportTypes";

export const validateAudioExport = (
  config: AudioExportConfig,
  tracks: AudioExportTrack[],
  fps: number
) => {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!config.outputPath.trim()) {
    errors.push("Output path belum ditentukan.");
  }

  if (!["wav", "mp3", "aac", "flac"].includes(config.format)) {
    errors.push("Format audio tidak didukung.");
  }

  if (![22050, 32000, 44100, 48000, 96000].includes(config.sampleRate)) {
    errors.push("Sample rate tidak didukung.");
  }

  if (![1, 2].includes(config.channels)) {
    errors.push("Jumlah channel harus 1 atau 2.");
  }

  if (fps <= 0 || !Number.isFinite(fps)) {
    errors.push("FPS proyek tidak valid.");
  }

  if (tracks.length === 0) {
    warnings.push("Tidak ada track audio untuk diekspor.");
  }

  for (const track of tracks) {
    if (!track.src.trim()) {
      errors.push(`Track ${track.id}: sumber audio kosong.`);
    }

    if (track.startFrame < 0 || !Number.isFinite(track.startFrame)) {
      errors.push(`Track ${track.id}: startFrame tidak valid.`);
    }

    if (
      track.durationFrames <= 0 ||
      !Number.isFinite(track.durationFrames)
    ) {
      errors.push(`Track ${track.id}: durasi tidak valid.`);
    }

    if (
      !Number.isFinite(track.volume) ||
      track.volume < 0 ||
      track.volume > 1
    ) {
      errors.push(`Track ${track.id}: volume harus antara 0 dan 1.`);
    }

    if (
      !Number.isFinite(track.playbackRate) ||
      track.playbackRate <= 0
    ) {
      errors.push(`Track ${track.id}: playback rate tidak valid.`);
    }
  }

  if (
    config.format === "mp3" ||
    config.format === "aac"
  ) {
    if (
      config.bitrate !== undefined &&
      (config.bitrate < 64 || config.bitrate > 512)
    ) {
      errors.push("Bitrate harus antara 64 dan 512 kbps.");
    }
  }

  if (config.format === "wav" || config.format === "flac") {
    if (
      config.bitDepth !== undefined &&
      ![16, 24, 32].includes(config.bitDepth)
    ) {
      errors.push("Bit depth tidak valid.");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
};
