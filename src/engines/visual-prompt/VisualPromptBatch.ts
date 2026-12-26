import type {
  VisualPromptInput,
  VisualPromptConfig,
  GeneratedVisualPrompt,
} from "./VisualPromptTypes";

import { generateVisualPrompt } from "./VisualPromptEngine";

export function generateVisualPromptBatch(
  scenes: VisualPromptInput[],
  config: VisualPromptConfig
): GeneratedVisualPrompt[] {
  return scenes.map((scene) =>
    generateVisualPrompt(scene, config)
  );
}
