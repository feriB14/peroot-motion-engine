import type {
  AudioExportConfig,
  AudioExportTrack,
} from "./AudioExportTypes";

import type { VideoProject } from "../VideoTypes";

export const buildAudioExportTracks = (
  project: VideoProject,
  config: AudioExportConfig
): AudioExportTrack[] => {
  const tracks: AudioExportTrack[] = [];

  const include = {
    music: config.includeMusic !== false,
    narration: config.includeNarration !== false,
    sfx: config.includeSfx !== false,
  };

  for (const audio of project.audios ?? []) {
    if (!include[audio.category]) continue;

    tracks.push({
      id: audio.id,
      category: audio.category,
      src: audio.src,
      startFrame: Math.max(0, audio.startFrame ?? 0),
      durationFrames: Math.max(
        1,
        audio.durationFrames ??
          project.scenes.reduce(
            (sum, scene) => sum + scene.durationFrames,
            0
          )
      ),
      volume: Math.max(0, Math.min(1, audio.volume ?? 1)),
      playbackRate: audio.playbackRate ?? 1,
      loop: audio.loop ?? false,
    });
  }

  if (include.narration) {
    for (const segment of project.narration?.segments ?? []) {
      tracks.push({
        id: segment.id,
        category: "narration",
        src: segment.src,
        startFrame: Math.max(0, segment.startFrame),
        durationFrames: Math.max(1, segment.durationFrames),
        volume: Math.max(0, Math.min(1, segment.volume ?? 1)),
        playbackRate: segment.playbackRate ?? 1,
        loop: false,
      });
    }
  }

  return tracks;
};
