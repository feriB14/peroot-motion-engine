export interface CharacterProfile {
  id: string;
  name: string;
  role: string;
  physicalAppearance: string;
  hairstyle: string;
  outfit: string;
  accessories?: string[];
  personality?: string;
  referenceDescription?: string;
}

export interface CharacterSceneAssignment {
  sceneId: string;
  characterIds: string[];
  action?: string;
  emotion?: string;
  pose?: string;
  location?: string;
}

export interface CharacterConsistencyConfig {
  profiles: CharacterProfile[];
  assignments: CharacterSceneAssignment[];
  preserveAppearance: boolean;
  includeNegativePrompt: boolean;
}

export interface CharacterPromptResult {
  sceneId: string;
  characterId: string;
  characterName: string;
  identityPrompt: string;
  scenePrompt: string;
  negativePrompt: string;
  fullPrompt: string;
}
