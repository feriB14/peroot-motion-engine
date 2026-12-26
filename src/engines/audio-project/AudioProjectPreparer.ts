import type { VideoProject } from "../VideoTypes";
import type {
  AudioPreparationOptions,
  AudioPreparationResult,
  AudioPreparationWarning,
} from "./AudioProjectTypes";

export class AudioProjectPreparer {
  prepare(
    project: VideoProject,
    options: AudioPreparationOptions = {}
  ): AudioPreparationResult {
    const warnings: AudioPreparationWarning[] = [];
    const strict = options.strict ?? true;
    const normalizeVolume = options.normalizeVolume ?? true;

    if (!Array.isArray(project.audios)) {
      return {
        project,
        processedTracks: 0,
        warnings,
      };
    }

    const audios = project.audios.map((audio) => {
      if (!audio.src || !audio.src.trim()) {
        if (strict) {
          throw new Error(
            `Audio ${audio.id}: sumber audio kosong.`
          );
        }

        warnings.push({
          audioId: audio.id,
          message: "Sumber audio kosong.",
        });

        return audio;
      }

      const startFrame = Math.max(
        0,
        Math.floor(audio.startFrame ?? 0)
      );

      const durationFrames =
        audio.durationFrames === undefined
          ? undefined
          : Math.max(1, Math.floor(audio.durationFrames));

      const rawVolume = audio.volume ?? 1;

      const volume = normalizeVolume
        ? Math.max(0, Math.min(1, rawVolume))
        : rawVolume;

      const playbackRate = audio.playbackRate ?? 1;

      if (!Number.isFinite(playbackRate) || playbackRate <= 0) {
        throw new Error(
          `Audio ${audio.id}: playbackRate tidak valid.`
        );
      }

      if (!Number.isFinite(rawVolume)) {
        throw new Error(
          `Audio ${audio.id}: volume tidak valid.`
        );
      }

      return {
        ...audio,
        startFrame,
        durationFrames,
        volume,
        playbackRate,
        fadeInFrames: Math.max(
          0,
          Math.floor(audio.fadeInFrames ?? 0)
        ),
        fadeOutFrames: Math.max(
          0,
          Math.floor(audio.fadeOutFrames ?? 0)
        ),
      };
    });

    return {
      project: {
        ...project,
        audios,
      },
      processedTracks: audios.length,
      warnings,
    };
  }
}
