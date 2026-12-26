import type { NarrationSegment } from "../engines/voice-narration/NarrationTypes";

import {
  applyNarrationPreset,
} from "../engines/voice-narration/NarrationPresets";

export const KELUD_NARRATION: NarrationSegment[] = [
  applyNarrationPreset(
    {
      id: "kelud-001",
      src: "/audio/narration/kelud-001.mp3",
      text: "Di Jawa Timur, berdiri sebuah gunung yang menyimpan legenda.",
      startFrame: 0,
      durationFrames: 120,
    },
    "documentary"
  ),

  applyNarrationPreset(
    {
      id: "kelud-002",
      src: "/audio/narration/kelud-002.mp3",
      text: "Gunung itu dikenal dengan nama Gunung Kelud.",
      startFrame: 120,
      durationFrames: 120,
    },
    "documentary"
  ),

  applyNarrationPreset(
    {
      id: "kelud-003",
      src: "/audio/narration/kelud-003.mp3",
      text: "Kisahnya diwariskan dari generasi ke generasi.",
      startFrame: 240,
      durationFrames: 120,
    },
    "cinematic"
  ),

  applyNarrationPreset(
    {
      id: "kelud-004",
      src: "/audio/narration/kelud-004.mp3",
      text: "Sebuah cerita tentang cinta, pengkhianatan, dan kemarahan.",
      startFrame: 360,
      durationFrames: 150,
    },
    "dramatic"
  ),
];
