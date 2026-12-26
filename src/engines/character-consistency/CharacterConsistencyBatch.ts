import {
  CharacterProfile,
  CharacterSceneAssignment,
  CharacterPromptResult,
} from "./CharacterConsistencyTypes";

import {
  generateSceneCharacterPrompts,
} from "./CharacterConsistencyEngine";

export const generateCharacterPromptBatch = (
  assignments: CharacterSceneAssignment[],
  profiles: CharacterProfile[],
  includeNegativePrompt = true,
): CharacterPromptResult[] => {
  return assignments.flatMap((assignment) =>
    generateSceneCharacterPrompts(
      assignment,
      profiles,
      includeNegativePrompt,
    ),
  );
};
