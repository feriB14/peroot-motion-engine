import { CharacterProfile } from "./CharacterConsistencyTypes";

export const CHARACTER_PRESETS: Record<string, Partial<CharacterProfile>> = {
  historicalJavanese: {
    role: "Tokoh dalam latar sejarah Jawa",
    outfit: "Pakaian tradisional Jawa",
    accessories: ["Aksesori tradisional sederhana"],
  },

  royalCharacter: {
    role: "Tokoh kerajaan",
    outfit: "Busana bangsawan Jawa dengan detail tradisional",
    accessories: ["Aksesori kerajaan"],
  },

  warriorCharacter: {
    role: "Prajurit",
    outfit: "Busana prajurit tradisional Jawa",
    accessories: ["Perlengkapan prajurit tradisional"],
  },
};

export const CHARACTER_NEGATIVE_PROMPT = [
  "different face",
  "different hairstyle",
  "different clothing",
  "different accessories",
  "inconsistent character design",
  "unintended age change",
  "unintended body proportion change",
].join(", ");
