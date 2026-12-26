import type { SubtitleCue } from "../engines/subtitle/SubtitleTypes";

export const KELUD_SUBTITLES: SubtitleCue[] = [
  {
    id: "subtitle-001",
    text: "Di Jawa Timur, berdiri sebuah gunung yang menyimpan legenda.",
    startFrame: 0,
    endFrame: 120,
  },
  {
    id: "subtitle-002",
    text: "Gunung itu dikenal dengan nama Gunung Kelud.",
    startFrame: 120,
    endFrame: 240,
  },
  {
    id: "subtitle-003",
    text: "Kisahnya diwariskan dari generasi ke generasi.",
    startFrame: 240,
    endFrame: 360,
  },
  {
    id: "subtitle-004",
    text: "Sebuah cerita tentang cinta, pengkhianatan, dan kemarahan.",
    startFrame: 360,
    endFrame: 510,
  },
];

export const KARAOKE_SUBTITLE_EXAMPLE: SubtitleCue[] = [
  {
    id: "karaoke-001",
    text: "Inilah kisah Gunung Kelud.",
    startFrame: 0,
    endFrame: 120,
    words: [
      {
        text: "Inilah",
        startFrame: 0,
        endFrame: 25,
      },
      {
        text: "kisah",
        startFrame: 25,
        endFrame: 55,
      },
      {
        text: "Gunung",
        startFrame: 55,
        endFrame: 85,
      },
      {
        text: "Kelud.",
        startFrame: 85,
        endFrame: 120,
      },
    ],
  },
];
