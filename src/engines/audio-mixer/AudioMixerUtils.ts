import type { AudioTrack } from "./AudioMixerTypes";

export function getTrackEndFrame(
  track: AudioTrack
): number {
  return track.startFrame + track.durationFrames;
}

export function getTrackVolume(
  localFrame: number,
  track: AudioTrack,
  categoryVolume = 1,
  masterVolume = 1
): number {
  if (track.muted) return 0;

  const baseVolume = Math.max(
    0,
    Math.min(1, (track.volume ?? 1) * categoryVolume * masterVolume)
  );

  let volume = baseVolume;

  const fadeIn = Math.max(0, track.fadeInFrames ?? 0);
  const fadeOut = Math.max(0, track.fadeOutFrames ?? 0);

  if (fadeIn > 0 && localFrame < fadeIn) {
    volume *= Math.max(0, localFrame / fadeIn);
  }

  const remaining =
    track.durationFrames - localFrame;

  if (fadeOut > 0 && remaining < fadeOut) {
    volume *= Math.max(0, remaining / fadeOut);
  }

  return Math.max(0, Math.min(1, volume));
}

export function sortAudioTracks(
  tracks: AudioTrack[]
): AudioTrack[] {
  return [...tracks].sort(
    (a, b) => a.startFrame - b.startFrame
  );
}

export function getTracksByType(
  tracks: AudioTrack[],
  type: AudioTrack["type"]
): AudioTrack[] {
  return tracks.filter((track) => track.type === type);
}

export function validateAudioTracks(
  tracks: AudioTrack[]
): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();

  for (const track of tracks) {
    if (!track.id.trim()) {
      errors.push("ID audio kosong.");
    }

    if (ids.has(track.id)) {
      errors.push(`ID audio duplikat: ${track.id}`);
    }

    ids.add(track.id);

    if (!track.src.trim()) {
      errors.push(`Sumber audio kosong: ${track.id}`);
    }

    if (track.startFrame < 0) {
      errors.push(`Frame awal negatif: ${track.id}`);
    }

    if (track.durationFrames <= 0) {
      errors.push(`Durasi audio tidak valid: ${track.id}`);
    }

    if (
      track.volume !== undefined &&
      (track.volume < 0 || track.volume > 1)
    ) {
      errors.push(`Volume tidak valid: ${track.id}`);
    }

    if (
      track.playbackRate !== undefined &&
      track.playbackRate <= 0
    ) {
      errors.push(`Playback rate tidak valid: ${track.id}`);
    }
  }

  return errors;
}
