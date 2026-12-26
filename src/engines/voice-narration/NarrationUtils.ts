import type {
  NarrationSegment,
  NarrationSubtitleCue,
} from "./NarrationTypes";

export function sortNarrationSegments(
  segments: NarrationSegment[]
): NarrationSegment[] {
  return [...segments].sort(
    (a, b) => a.startFrame - b.startFrame
  );
}

export function getNarrationEndFrame(
  segment: NarrationSegment
): number {
  return segment.startFrame + segment.durationFrames;
}

export function getNarrationDuration(
  segments: NarrationSegment[]
): number {
  return segments.reduce(
    (maximum, segment) =>
      Math.max(maximum, getNarrationEndFrame(segment)),
    0
  );
}

export function getNarrationVolume(
  localFrame: number,
  segment: NarrationSegment,
  defaultVolume = 1
): number {
  const volume = segment.volume ?? defaultVolume;
  const fadeIn = Math.max(0, segment.fadeInFrames ?? 0);
  const fadeOut = Math.max(0, segment.fadeOutFrames ?? 0);

  let result = volume;

  if (fadeIn > 0 && localFrame < fadeIn) {
    result *= Math.max(0, localFrame / fadeIn);
  }

  const remaining =
    segment.durationFrames - localFrame;

  if (fadeOut > 0 && remaining < fadeOut) {
    result *= Math.max(0, remaining / fadeOut);
  }

  return Math.min(1, Math.max(0, result));
}

export function createNarrationSubtitleCues(
  segments: NarrationSegment[]
): NarrationSubtitleCue[] {
  return segments
    .filter((segment) => segment.text.trim().length > 0)
    .map((segment) => ({
      id: `narration-${segment.id}`,
      text: segment.text,
      startFrame: segment.startFrame,
      endFrame:
        segment.startFrame + segment.durationFrames,
    }));
}

export function validateNarrationSegments(
  segments: NarrationSegment[]
): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();

  for (const segment of segments) {
    if (!segment.id.trim()) {
      errors.push("ID segmen narasi kosong.");
    }

    if (ids.has(segment.id)) {
      errors.push(`ID narasi duplikat: ${segment.id}`);
    }

    ids.add(segment.id);

    if (!segment.src.trim()) {
      errors.push(`Sumber audio kosong: ${segment.id}`);
    }

    if (segment.startFrame < 0) {
      errors.push(`Frame awal negatif: ${segment.id}`);
    }

    if (segment.durationFrames <= 0) {
      errors.push(`Durasi tidak valid: ${segment.id}`);
    }

    if (
      segment.volume !== undefined &&
      (segment.volume < 0 || segment.volume > 1)
    ) {
      errors.push(`Volume harus 0 sampai 1: ${segment.id}`);
    }

    if (
      segment.playbackRate !== undefined &&
      segment.playbackRate <= 0
    ) {
      errors.push(`Playback rate tidak valid: ${segment.id}`);
    }
  }

  return errors;
}
