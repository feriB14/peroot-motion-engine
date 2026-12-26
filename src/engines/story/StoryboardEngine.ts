import type { SceneInput } from "../scenes2d/SceneTypes";

type Camera = NonNullable<SceneInput["camera"]>;
type Transition = NonNullable<SceneInput["transition"]>;

const classifyScene = (text: string) => {
  const value = text.toLowerCase();

  if (/marah|konflik|bertengkar|dimarahi|tekanan|dimaki|deadline/.test(value))
    return { shot: "close-up", movement: "impact" };

  if (/berjalan|perjalanan|pergi|pulang|menuju|berlari/.test(value))
    return { shot: "wide", movement: "slide" };

  if (/berpikir|merenung|bingung|memikirkan|membayangkan/.test(value))
    return { shot: "close-up", movement: "fade" };

  if (/bekerja|kantor|komputer|mengetik|rapat|pegawai/.test(value))
    return { shot: "medium", movement: "fade" };

  if (/sedih|kecewa|menangis|kehilangan/.test(value))
    return { shot: "close-up", movement: "fade" };

  if (/senang|bahagia|berhasil|tertawa|gembira/.test(value))
    return { shot: "medium", movement: "impact" };

  return { shot: "wide", movement: "fade" };
};

const composeCharacters = (
  characters: NonNullable<SceneInput["characters"]>,
  sceneIndex: number
) => {
  const count = characters.length;
  if (!count) return characters;

  const averageX =
    characters.reduce((sum, item) => sum + (item.x ?? 540), 0) / count;

  return characters.map((character, index) => {
    const offset = count > 1
      ? (index - (count - 1) / 2) * 230
      : Math.sin(sceneIndex * 1.7) * 65;

    return {
      ...character,
      x: averageX + offset,
      y: (character.y ?? 850) + Math.sin(sceneIndex + index) * 12,
      scale: (character.scale ?? 1) * (
        count > 1 ? 0.95 : 1 + Math.sin(sceneIndex * 1.3) * 0.035
      ),
    };
  });
};

const composeObjects = (
  objects: NonNullable<SceneInput["objects"]>,
  sceneIndex: number
) => {
  const count = objects.length;

  return objects.map((object, index) => {
    const centered = index - (count - 1) / 2;

    return {
      ...object,
      x: (object.x ?? 540) + centered * 90 +
        Math.sin(sceneIndex * 1.4 + index) * 14,
      y: (object.y ?? 850) + Math.cos(sceneIndex + index) * 10,
      scale: (object.scale ?? 1) * (
        index === 0 ? 1 : 0.92
      ),
    };
  });
};

export const buildStoryboard = (scenes: SceneInput[]): SceneInput[] => {
  return scenes.map((scene, index) => {
    const profile = classifyScene(scene.narration);
    const value = scene.narration.toLowerCase();

    const cameraType = (
      profile.shot === "close-up"
        ? "close-up"
        : profile.shot === "wide"
          ? "wide"
          : index % 2 === 0
            ? "slow-zoom"
            : "pan-left"
    ) as Camera;

    const transitionType = (
      profile.movement === "impact"
        ? "flash"
        : profile.movement === "slide"
          ? "slide"
          : "fade"
    ) as Transition;

    const characters = (scene.characters ?? []).map((character) => {
      let expression = character.expression;
      let pose = character.pose;

      if (/marah|kesal|jengkel|dimarahi|tekanan/.test(value))
        expression = "angry" as typeof expression;
      else if (/sedih|kecewa|menangis/.test(value))
        expression = "sad" as typeof expression;
      else if (/senang|bahagia|berhasil|tertawa/.test(value))
        expression = "happy" as typeof expression;
      else if (/bingung|heran|merenung|memikirkan/.test(value))
        expression = "thinking" as typeof expression;
      else if (/takut|khawatir|cemas|panik/.test(value))
        expression = "scared" as typeof expression;

      if (/berlari|lari mengejar/.test(value))
        pose = "run" as typeof pose;
      else if (/berjalan|pergi|pulang|melangkah/.test(value))
        pose = "walk" as typeof pose;
      else if (/mengetik|bekerja|menulis/.test(value))
        pose = "work" as typeof pose;
      else if (/duduk|bersandar/.test(value))
        pose = "sit" as typeof pose;

      return { ...character, expression, pose };
    });

    return {
      ...scene,
      camera: cameraType,
      transition: transitionType,
      characters: composeCharacters(characters, index),
      objects: composeObjects(scene.objects ?? [], index),
    };
  });
};
