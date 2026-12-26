import type { CharacterDefinition } from "./CharacterTypes";

export const CHARACTER_CATALOG: Record<string, CharacterDefinition> = {
  villageChild: {
    id: "villageChild",
    name: "Anak Desa",
    age: "child",
    skin: "#C98F6C",
    hair: "#29201D",
    shirt: "#2878C8",
    pants: "#344B70",
    shoes: "#292929",
    accessory: "none",
  },

  father: {
    id: "father",
    name: "Ayah",
    age: "adult",
    skin: "#A96F50",
    hair: "#29201D",
    shirt: "#63845D",
    pants: "#454545",
    shoes: "#292929",
    accessory: "none",
  },

  teacher: {
    id: "teacher",
    name: "Guru",
    age: "adult",
    skin: "#D5A17C",
    hair: "#30251F",
    shirt: "#E8E8E8",
    pants: "#283D5A",
    shoes: "#292929",
    accessory: "glasses",
  },
};

export const getCharacter = (
  id: string
): CharacterDefinition | undefined => CHARACTER_CATALOG[id];
