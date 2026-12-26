import {
  generateVisualPromptBatch,
} from "../engines/visual-prompt/VisualPromptBatch";

import {
  VISUAL_PROMPT_CONFIGS,
} from "../engines/visual-prompt/VisualPromptPresets";

import type {
  VisualPromptInput,
} from "../engines/visual-prompt/VisualPromptTypes";

export const KELUD_VISUAL_INPUTS: VisualPromptInput[] = [
  {
    sceneId: "kelud-001",
    sceneTitle: "Pembukaan Gunung Kelud",
    visualDescription:
      "A majestic volcanic mountain in East Java surrounded by mist and lush tropical forest",
    keywords: [
      "Gunung Kelud",
      "volcano",
      "East Java",
      "mist",
      "tropical forest",
    ],
    location: "East Java, Indonesia",
    cameraAngle: "aerial",
  },

  {
    sceneId: "kelud-002",
    sceneTitle: "Pengenalan Legenda",
    visualDescription:
      "An ancient Javanese royal palace with traditional architecture",
    keywords: [
      "ancient Java",
      "royal palace",
      "Javanese architecture",
      "historical atmosphere",
    ],
    location: "Ancient Java",
    cameraAngle: "wide",
  },

  {
    sceneId: "kelud-003",
    sceneTitle: "Konflik Cerita",
    visualDescription:
      "Two legendary warriors facing each other in a dramatic ancient Javanese setting",
    keywords: [
      "warriors",
      "conflict",
      "ancient Java",
      "dramatic confrontation",
    ],
    location: "Ancient Java",
    cameraAngle: "medium",
  },
];

export const KELUD_VISUAL_PROMPTS =
  generateVisualPromptBatch(
    KELUD_VISUAL_INPUTS,
    VISUAL_PROMPT_CONFIGS.legend
  );
