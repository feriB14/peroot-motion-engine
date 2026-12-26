import {
  CharacterProfile,
  CharacterSceneAssignment,
} from "./CharacterConsistencyTypes";

export const buildCharacterIdentity = (
  character: CharacterProfile,
): string => {
  const parts = [
    `Character name: ${character.name}`,
    `Role: ${character.role}`,
    `Physical appearance: ${character.physicalAppearance}`,
    `Hairstyle: ${character.hairstyle}`,
    `Outfit: ${character.outfit}`,
  ];

  if (character.accessories?.length) {
    parts.push(`Accessories: ${character.accessories.join(", ")}`);
  }

  if (character.personality) {
    parts.push(`Personality: ${character.personality}`);
  }

  if (character.referenceDescription) {
    parts.push(`Visual reference: ${character.referenceDescription}`);
  }

  return parts.join(". ");
};

export const getCharactersForScene = (
  assignment: CharacterSceneAssignment,
  profiles: CharacterProfile[],
): CharacterProfile[] => {
  return assignment.characterIds
    .map((id) => profiles.find((profile) => profile.id === id))
    .filter((profile): profile is CharacterProfile => Boolean(profile));
};

export const validateCharacterProfiles = (
  profiles: CharacterProfile[],
): string[] => {
  const errors: string[] = [];
  const ids = new Set<string>();

  profiles.forEach((profile, index) => {
    if (!profile.id.trim()) {
      errors.push(`Profile ${index}: ID is required`);
    }

    if (ids.has(profile.id)) {
      errors.push(`Duplicate character ID: ${profile.id}`);
    }

    ids.add(profile.id);

    if (!profile.name.trim()) {
      errors.push(`Profile ${profile.id}: name is required`);
    }

    if (!profile.physicalAppearance.trim()) {
      errors.push(`Profile ${profile.id}: physical appearance is required`);
    }

    if (!profile.hairstyle.trim()) {
      errors.push(`Profile ${profile.id}: hairstyle is required`);
    }

    if (!profile.outfit.trim()) {
      errors.push(`Profile ${profile.id}: outfit is required`);
    }
  });

  return errors;
};
