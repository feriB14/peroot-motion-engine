import {
  CharacterProfile,
  CharacterSceneAssignment,
  CharacterPromptResult,
} from "./CharacterConsistencyTypes";

import {
  buildCharacterIdentity,
} from "./CharacterConsistencyUtils";

import {
  CHARACTER_NEGATIVE_PROMPT,
} from "./CharacterConsistencyPresets";

export const generateCharacterPrompt = (
  character: CharacterProfile,
  assignment: CharacterSceneAssignment,
  includeNegativePrompt = true,
): CharacterPromptResult => {
  const identityPrompt = buildCharacterIdentity(character);

  const sceneDetails = [
    assignment.action && `Action: ${assignment.action}`,
    assignment.emotion && `Emotion: ${assignment.emotion}`,
    assignment.pose && `Pose: ${assignment.pose}`,
    assignment.location && `Location: ${assignment.location}`,
  ].filter(Boolean);

  const scenePrompt = sceneDetails.join(". ");

  const negativePrompt = includeNegativePrompt
    ? CHARACTER_NEGATIVE_PROMPT
    : "";

  const fullPrompt = [
    identityPrompt,
    "Maintain exactly the same character identity and visual appearance.",
    scenePrompt,
    negativePrompt
      ? `Avoid: ${negativePrompt}`
      : "",
  ].filter(Boolean).join(". ");

  return {
    sceneId: assignment.sceneId,
    characterId: character.id,
    characterName: character.name,
    identityPrompt,
    scenePrompt,
    negativePrompt,
    fullPrompt,
  };
};

export const generateSceneCharacterPrompts = (
  assignment: CharacterSceneAssignment,
  profiles: CharacterProfile[],
  includeNegativePrompt = true,
): CharacterPromptResult[] => {
  return assignment.characterIds
    .map((id) => profiles.find((profile) => profile.id === id))
    .filter((profile): profile is CharacterProfile => Boolean(profile))
    .map((profile) =>
      generateCharacterPrompt(
        profile,
        assignment,
        includeNegativePrompt,
      ),
    );
};
