import {
  CharacterProfile,
  CharacterSceneAssignment,
} from "../engines/character-consistency/CharacterConsistencyTypes";

export const KELUD_CHARACTERS: CharacterProfile[] = [
  {
    id: "lembu-suro",
    name: "Lembu Suro",
    role: "Tokoh dalam legenda Gunung Kelud",
    physicalAppearance:
      "Pria dewasa bertubuh tinggi besar dengan wajah tegas",
    hairstyle:
      "Rambut hitam panjang diikat ke belakang",
    outfit:
      "Busana tradisional Jawa bernuansa gelap dengan kain batik",
    accessories: [
      "Ikat kepala tradisional",
      "Keris di bagian pinggang",
    ],
    personality:
      "Tegas, misterius, dan penuh ambisi",
    referenceDescription:
      "Desain karakter ilustratif bergaya sinematik sejarah Jawa",
  },
  {
    id: "dewi-kilisuci",
    name: "Dewi Kilisuci",
    role: "Putri dalam legenda Gunung Kelud",
    physicalAppearance:
      "Perempuan dewasa dengan wajah anggun dan ekspresi tenang",
    hairstyle:
      "Rambut hitam panjang tersanggul rapi",
    outfit:
      "Busana bangsawan Jawa dengan kain batik dan warna keemasan",
    accessories: [
      "Perhiasan tradisional sederhana",
      "Sanggul berhias",
    ],
    personality:
      "Cerdas, tenang, dan berhati-hati",
    referenceDescription:
      "Desain karakter ilustratif bergaya sinematik sejarah Jawa",
  },
];

export const KELUD_CHARACTER_SCENES: CharacterSceneAssignment[] = [
  {
    sceneId: "scene-01",
    characterIds: ["dewi-kilisuci"],
    action: "Standing inside a royal palace",
    emotion: "Calm and thoughtful",
    pose: "Standing upright",
    location: "Traditional Javanese palace",
  },
  {
    sceneId: "scene-02",
    characterIds: ["lembu-suro"],
    action: "Walking toward the royal palace",
    emotion: "Determined",
    pose: "Walking",
    location: "Ancient Javanese palace courtyard",
  },
  {
    sceneId: "scene-03",
    characterIds: ["lembu-suro", "dewi-kilisuci"],
    action: "Facing each other in a royal hall",
    emotion: "Serious conversation",
    pose: "Standing face to face",
    location: "Traditional Javanese royal hall",
  },
];
