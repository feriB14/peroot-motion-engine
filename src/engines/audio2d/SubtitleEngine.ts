import type {
  NarrationAlignment,
  SubtitleSegment,
  WordTiming,
} from "./AudioTypes";

export const alignmentToWords = (
  alignment: NarrationAlignment
): WordTiming[] => {
  const { characters, characterStartTimes, characterEndTimes } = alignment;

  if (
    characters.length !== characterStartTimes.length ||
    characters.length !== characterEndTimes.length
  ) {
    throw new Error("Data alignment ElevenLabs tidak konsisten.");
  }

  const words: WordTiming[] = [];
  let currentText = "";
  let start = 0;
  let end = 0;

  for (let i = 0; i < characters.length; i++) {
    const character = characters[i];

    if (!currentText) start = characterStartTimes[i];

    currentText += character;
    end = characterEndTimes[i];

    if (/\s/.test(character) || i === characters.length - 1) {
      const text = currentText.trim();

      if (text) {
        words.push({ text, start, end });
      }

      currentText = "";
    }
  }

  return words;
};

export const createSubtitleSegments = (
  words: WordTiming[],
  options: {
    maxWords?: number;
    maxCharacters?: number;
    maxDuration?: number;
    sentenceBreaks?: boolean;
  } = {}
): SubtitleSegment[] => {
  const maxWords = options.maxWords ?? 8;
  const maxCharacters = options.maxCharacters ?? 48;
  const maxDuration = options.maxDuration ?? 4.5;
  const sentenceBreaks = options.sentenceBreaks ?? true;

  const segments: SubtitleSegment[] = [];
  let current: WordTiming[] = [];

  const flush = () => {
    if (!current.length) return;

    segments.push({
      text: current.map((word) => word.text).join(" "),
      start: current[0].start,
      end: current[current.length - 1].end,
    });

    current = [];
  };

  for (const word of words) {
    const candidate = [...current, word];
    const textLength = candidate
      .map((item) => item.text)
      .join(" ").length;

    const duration =
      candidate[candidate.length - 1].end - candidate[0].start;

    const sentenceEnded =
      sentenceBreaks && /[.!?]["')\]]?$/.test(word.text);

    if (
      current.length > 0 &&
      (
        candidate.length > maxWords ||
        textLength > maxCharacters ||
        duration > maxDuration
      )
    ) {
      flush();
    }

    current.push(word);

    if (sentenceEnded) flush();
  }

  flush();

  return segments;
};

export const getNarrationDuration = (
  words: WordTiming[],
  padding = 1.5
): number => {
  if (!words.length) return 0;

  const lastEnd = Math.max(...words.map((word) => word.end));
  return Math.max(0, lastEnd + padding);
};

export const buildSubtitleTimeline = (
  alignment: NarrationAlignment
): SubtitleSegment[] => {
  return createSubtitleSegments(alignmentToWords(alignment));
};
