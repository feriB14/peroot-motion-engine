import type {
  NarrationAlignment,
  NarrationPlan,
} from "./AudioTypes";

import {
  alignmentToWords,
  createSubtitleSegments,
  getNarrationDuration,
} from "./SubtitleEngine";

export const createNarrationPlan = (
  text: string,
  alignment: NarrationAlignment
): NarrationPlan => {
  const words = alignmentToWords(alignment);
  const subtitles = createSubtitleSegments(words);

  return {
    text,
    words,
    subtitles,
    duration: getNarrationDuration(words),
  };
};

export const joinSceneNarrations = (
  narrations: string[]
): string => {
  return narrations
    .map((text) => text.trim())
    .filter(Boolean)
    .join(" ");
};
