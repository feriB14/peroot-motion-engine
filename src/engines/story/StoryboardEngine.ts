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

  const averageX = characters.reduce(
    (sum, item) => sum + (item.x ?? 540), 0
  ) / count;

  return characters.map((character, index) => {
    const spacing = count > 1 ? Math.min(250, 700 / (count - 1)) : 0;
    const offset = count > 1
      ? (index - (count - 1) / 2) * spacing
      : Math.sin(sceneIndex * 1.7) * 48;

    return {
      ...character,
      x: Math.max(150, Math.min(930,
        count > 1 ? 540 + offset : averageX + offset
      )),
      y: Math.max(420, Math.min(1450,
        (character.y ?? 850) + Math.sin(sceneIndex * 0.8 + index) * 9
      )),
      scale: Math.max(0.65, Math.min(1.5,
        (character.scale ?? 1) *
        (count > 1 ? 0.94 : 1 + Math.sin(sceneIndex * 1.15) * 0.025)
      )),
    };
  });
};

const composeObjects = (
  objects: NonNullable<SceneInput["objects"]>,
  sceneIndex: number
) => {
  const count = objects.length;
  if (!count) return objects;

  return objects.map((object, index) => {
    const centered = index - (count - 1) / 2;
    const direction = sceneIndex % 2 === 0 ? 1 : -1;

    return {
      ...object,
      x: Math.max(90, Math.min(990,
        (object.x ?? 540) + centered * 105 +
        Math.sin(sceneIndex * 1.1 + index * 1.7) * 22 * direction
      )),
      y: Math.max(250, Math.min(1650,
        (object.y ?? 850) + Math.cos(sceneIndex * 0.9 + index * 1.3) * 16
      )),
      scale: Math.max(0.55, Math.min(1.6,
        (object.scale ?? 1) *
        (index === 0 ? 1 : 0.88 + ((sceneIndex + index) % 3) * 0.035)
      )),
    };
  });
};


const resolveSceneVisuals = (scene: SceneInput) => {
  const value = scene.narration.toLowerCase();

  let background = scene.background;
  let preferred: string[] = [];

  if (/kantor|pekerjaan|pegawai|atasan|bos|gaji|lembur|deadline|rapat|komputer|mengetik|karier/.test(value)) {
    background = "office";
    preferred = ["table", "chair", "clock", "book"];
  } else if (/motor|jalanan|macet|berkendara|perjalanan|berangkat|pulang/.test(value)) {
    background = "road";
    preferred = ["motorcycle", "clock"];
  } else if (/sekolah|belajar|guru|murid|ujian|pelajaran/.test(value)) {
    background = "school";
    preferred = ["book", "table", "chair"];
  } else if (/rumah|keluarga|makan|dapur|istirahat/.test(value)) {
    background = "village_house";
    preferred = ["table", "chair", "clock"];
  } else if (/desa|kampung|sawah|petani|pepohonan/.test(value)) {
    background = "village";
    preferred = ["tree", "table"];
  }

  const available = scene.objects ?? [];
  const selected = available.filter(item =>
    preferred.includes(item.assetId)
  );

  return {
    background,
    objects: selected.length ? selected : available,
  };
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

    const visuals = resolveSceneVisuals(scene);

    return {
      ...scene,
      background: visuals.background,
      camera: cameraType,
      transition: transitionType, // eslint-disable-line @remotion/non-pure-animation -- metadata adegan
      characters: composeCharacters(characters, index),
      objects: composeObjects(visuals.objects, index),
    };
  });
};
