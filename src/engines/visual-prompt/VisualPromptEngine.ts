import type {
  VisualPromptInput,
  VisualPromptConfig,
  GeneratedVisualPrompt,
} from "./VisualPromptTypes";

import { buildCameraPrompt } from "./CameraPromptBuilder";

export function generateVisualPrompt(
  input: VisualPromptInput,
  config: VisualPromptConfig
): GeneratedVisualPrompt {
  const cameraAngle =
    input.cameraAngle ?? config.defaultCameraAngle;

  const sections = [
    `Scene: ${input.sceneTitle}.`,
    `Visual description: ${input.visualDescription}.`,
  ];

  if (
    config.includeKeywords &&
    input.keywords.length > 0
  ) {
    sections.push(
      `Visual keywords: ${input.keywords.join(", ")}.`
    );
  }

  if (input.location) {
    sections.push(`Location: ${input.location}.`);
  }

  if (
    config.includeCharacterConsistency &&
    input.characters?.length
  ) {
    sections.push(
      `Character consistency: ${input.characters.join(", ")}.`
    );
  }

  sections.push(
    `Camera: ${buildCameraPrompt(cameraAngle)}.`
  );

  sections.push(
    `Art direction: ${config.style.artStyle}.`
  );

  sections.push(
    `Color palette: ${config.style.colorPalette}.`
  );

  sections.push(
    `Lighting: ${config.style.lighting}.`
  );

  sections.push(
    `Atmosphere: ${config.style.atmosphere}.`
  );

  sections.push(
    "High visual quality, detailed composition, coherent perspective, professional cinematic production."
  );

  return {
    sceneId: input.sceneId,
    prompt: sections.join("\n"),
    negativePrompt: config.negativePrompt,
    cameraAngle,
    aspectRatio: config.style.aspectRatio,
    style: config.style,
  };
}
