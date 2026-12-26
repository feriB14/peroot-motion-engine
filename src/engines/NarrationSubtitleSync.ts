import type { NarrationSegment } from "./voice-narration/NarrationTypes";
import type { SubtitleCue } from "./subtitle/SubtitleTypes";

export const buildNarrationSubtitleCues = (
  segments: NarrationSegment[]
): SubtitleCue[] => {
  return segments
    .filter((segment) => segment.text.trim().length > 0)
    .map((segment) => ({
      id: `subtitle-${segment.id}`,
      text: segment.text.trim(),
      startFrame: Math.max(0, segment.startFrame),
      endFrame: Math.max(
        segment.startFrame + 1,
        segment.startFrame + segment.durationFrames
      ),
    }));
};
