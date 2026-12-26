import type {
  SceneCharacter,
  SceneObject,
} from "../scenes2d/SceneTypes";

interface VisualProfile {
  keywords: string[];
  background: string;
  character: string;
  expression: "neutral" | "happy" | "sad" | "angry" | "surprised" | "thinking";
  pose: "standing" | "sitting" | "walking" | "running" | "working";
  objects: string[];
}

const PROFILES: VisualProfile[] = [
  {
    keywords: ["kantor", "kerja", "pekerjaan", "bos", "lembur", "rapat", "gaji", "deadline"],
    background: "office",
    character: "worker",
    expression: "thinking",
    pose: "working",
    objects: ["desk", "computer", "clock", "phone"],
  },
  {
    keywords: ["uang", "tagihan", "cicilan", "utang", "dompet", "gaji"],
    background: "home",
    character: "father",
    expression: "sad",
    pose: "sitting",
    objects: ["table", "phone", "wallet", "bill"],
  },
  {
    keywords: ["sekolah", "guru", "murid", "belajar", "ujian"],
    background: "school",
    character: "teacher",
    expression: "neutral",
    pose: "standing",
    objects: ["book", "table", "clock"],
  },
  {
    keywords: ["motor", "jalan", "macet", "kendaraan", "perjalanan"],
    background: "road",
    character: "worker",
    expression: "angry",
    pose: "standing",
    objects: ["motorcycle", "clock", "phone"],
  },
  {
    keywords: ["keluarga", "anak", "istri", "rumah", "pulang"],
    background: "home",
    character: "father",
    expression: "happy",
    pose: "standing",
    objects: ["table", "chair", "clock"],
  },
];

const DEFAULT_PROFILE: VisualProfile = {
  keywords: [],
  background: "village",
  character: "father",
  expression: "neutral",
  pose: "standing",
  objects: ["table", "chair"],
};

const containsKeyword = (text: string, keyword: string) =>
  new RegExp(`(^|[^a-z0-9])${keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z0-9]|$)`, "i").test(text);

export const analyzeVisualContext = (narration: string) => {
  const text = narration.toLowerCase();

  const scored = PROFILES.map((profile) => ({
    profile,
    score: profile.keywords.reduce(
      (total, keyword) => total + (containsKeyword(text, keyword) ? 1 : 0),
      0
    ),
  })).sort((a, b) => b.score - a.score);

  const selected = scored[0]?.score ? scored[0].profile : DEFAULT_PROFILE;

  const character: SceneCharacter = {
    characterId: selected.character,
    x: 420,
    y: 850,
    scale: 1.5,
    expression: selected.expression,
    pose: ({ running: "run", walking: "walk", standing: "idle", sitting: "sit", working: "sit" } as const)[selected.pose],
  } as SceneCharacter;

  const objects: SceneObject[] = selected.objects.map((assetId, index) => ({
    assetId,
    x: 570 + index * 125,
    y: 900,
    scale: 1,
  } as SceneObject));

  return {
    background: selected.background,
    characters: [character],
    objects,
    matchedKeywords: selected.keywords.filter((keyword) =>
      containsKeyword(text, keyword)
    ),
  };
};
