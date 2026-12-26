import type {
  SubtitleCue,
  SubtitleWord,
} from "./SubtitleTypes";

export function findActiveSubtitle(
  cues: SubtitleCue[],
  frame: number
): SubtitleCue | undefined {
  return cues.find(
    (cue) =>
      frame >= cue.startFrame &&
      frame < cue.endFrame
  );
}

export function findActiveWord(
  words: SubtitleWord[],
  frame: number
): number {
  return words.findIndex(
    (word) =>
      frame >= word.startFrame &&
      frame < word.endFrame
  );
}

export function secondsToFrames(
  seconds: number,
  fps: number
): number {
  return Math.round(seconds * fps);
}

export function framesToSeconds(
  frames: number,
  fps: number
): number {
  return frames / fps;
}

export function splitSubtitleLines(
  text: string,
  maxCharacters = 42
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    const candidate = currentLine
      ? `${currentLine} ${word}`
      : word;

    if (
      candidate.length > maxCharacters &&
      currentLine
    ) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = candidate;
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }

  return lines;
}

export function validateSubtitleCues(
  cues: SubtitleCue[]
): string[] {
  const errors: string[] = [];

  for (const cue of cues) {
    if (!cue.id) {
      errors.push("Subtitle memiliki ID kosong.");
    }

    if (!cue.text.trim()) {
      errors.push(`Subtitle ${cue.id} memiliki teks kosong.`);
    }

    if (cue.startFrame < 0) {
      errors.push(`Subtitle ${cue.id} memiliki startFrame negatif.`);
    }

    if (cue.endFrame <= cue.startFrame) {
      errors.push(`Subtitle ${cue.id} memiliki rentang frame tidak valid.`);
    }

    if (cue.words) {
      for (const word of cue.words) {
        if (word.endFrame <= word.startFrame) {
          errors.push(
            `Timestamp kata pada subtitle ${cue.id} tidak valid.`
          );
        }
      }
    }
  }

  return errors;
}
