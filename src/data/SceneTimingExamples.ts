import type { SceneTimingInput } from "../engines/scene-timing/SceneTimingTypes";

export const KELUD_SCENE_TIMING: SceneTimingInput[] = [
  {
    id: "opening",
    narrationText:
      "Di Jawa Timur, terdapat sebuah gunung yang menyimpan kisah legenda.",
    narrationDurationFrames: 120,
    subtitleText:
      "Di Jawa Timur, terdapat sebuah gunung yang menyimpan kisah legenda.",
    visualWeight: "heavy",
  },

  {
    id: "introduction",
    narrationText:
      "Gunung itu dikenal dengan nama Gunung Kelud.",
    narrationDurationFrames: 90,
    subtitleText:
      "Gunung itu dikenal dengan nama Gunung Kelud.",
    visualWeight: "normal",
  },

  {
    id: "legend",
    narrationText:
      "Kisahnya berkaitan dengan cinta, pengkhianatan, dan kemarahan.",
    narrationDurationFrames: 150,
    subtitleText:
      "Kisahnya berkaitan dengan cinta, pengkhianatan, dan kemarahan.",
    visualWeight: "heavy",
  },

  {
    id: "ending",
    narrationText:
      "Hingga kini, legenda Gunung Kelud tetap hidup dalam ingatan masyarakat.",
    narrationDurationFrames: 120,
    subtitleText:
      "Hingga kini, legenda Gunung Kelud tetap hidup dalam ingatan masyarakat.",
    visualWeight: "normal",
    pauseAfterFrames: 45,
  },
];
