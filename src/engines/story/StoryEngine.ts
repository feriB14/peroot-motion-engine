import { generateScenes } from "../scenes2d/SceneGenerator";
import type { SceneInput } from "../scenes2d/SceneTypes";
import type { StoryRequest, StoryResult } from "./StoryTypes";
import { buildStoryboard } from "./StoryboardEngine";

const splitNarration = (text: string): string[] => {
  const paragraphs = text
    .split(/\n+/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (paragraphs.length > 1) return paragraphs;

  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) ?? [];

  const groups: string[] = [];

  for (let i = 0; i < sentences.length; i += 2) {
    groups.push(
      sentences.slice(i, i + 2).join(" ").trim()
    );
  }

  return groups.filter(Boolean);
};

const selectVisuals = (text: string, index: number) => {
  const value = text.toLowerCase();

  if (/kerja|kantor|bos|pegawai|gaji|pekerjaan|lembur|deadline|rapat|target|komputer|atasan|karyawan|shift|meeting/.test(value)) {
    return {
      background: "office",
      characterId: "father",
      objects: ["table", "clock", "book", "chair"],
    };
  }

  if (/uang|tagihan|cicilan|utang|dompet|harga|mahal|belanja|bayar/.test(value)) {
    return {
      background: "village_house",
      characterId: "father",
      objects: ["table", "clock", "book"],
    };
  }

  if (/sekolah|guru|kelas|belajar|murid|ujian/.test(value)) {
    return {
      background: "school",
      characterId: "villageChild",
      objects: ["book", "table", "chair"],
    };
  }

  if (/jalan|perjalanan|motor|kendaraan|macet|berangkat|pergi/.test(value)) {
    return {
      background: "road",
      characterId: "father",
      objects: ["motorcycle", "clock"],
    };
  }

  if (/ayah|ibu|orang tua|keluarga|rumah|anak|istri|pulang/.test(value)) {
    return {
      background: "village_house",
      characterId: "father",
      objects: ["table", "chair", "clock"],
    };
  }

  return {
    background: "village",
    characterId: index % 2 === 0 ? "father" : "villageChild",
    objects: ["tree", "table"],
  };
};

const selectExpression = (text: string) => {
  const value = text.toLowerCase();

  if (/bahagia|senang|berhasil|tersenyum|gembira/.test(value)) return "happy";
  if (/sedih|kehilangan|menangis|gagal|kecewa/.test(value)) return "sad";
  if (/marah|kesal|geram|benci/.test(value)) return "angry";
  if (/takut|khawatir|cemas|panik/.test(value)) return "scared";
  if (/terkejut|ternyata|tiba-tiba/.test(value)) return "surprised";

  return "neutral";
};

const selectPose = (text: string) => {
  const value = text.toLowerCase();

  if (/berlari|lari|terburu-buru/.test(value)) return "run";
  if (/berjalan|pergi|melangkah|menuju/.test(value)) return "walk";
  if (/duduk|istirahat|menunggu/.test(value)) return "sit";
  if (/berbicara|berkata|menjelaskan|berteriak/.test(value)) return "talk";

  return "idle";
};

export const createStory = (request: StoryRequest): StoryResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  const title = request.title.trim();
  const theme = request.theme.trim();
  const narration = request.narration.trim();

  if (!title) errors.push("Judul cerita belum diisi.");
  if (!theme) errors.push("Tema cerita belum diisi.");
  if (!narration) errors.push("Naskah narasi masih kosong.");

  if (errors.length) {
    return {
      title,
      theme,
      narration,
      scenes: [],
      totalDuration: 0,
      errors,
      warnings,
    };
  }

  const paragraphs = splitNarration(narration);

  if (paragraphs.length > 12) {
    warnings.push(
      "Cerita memiliki lebih dari 12 bagian. Pertimbangkan membaginya menjadi beberapa video."
    );
  }

  const targetDuration = Math.max(
    5,
    request.targetDuration ?? 60
  );

  const totalCharacters = paragraphs.reduce(
    (sum, paragraph) => sum + paragraph.length,
    0
  );

  let allocatedDuration = 0;

  const scenes: SceneInput[] = paragraphs.map((paragraph, index) => {
    const proportionalDuration =
      totalCharacters > 0
        ? (paragraph.length / totalCharacters) * targetDuration
        : targetDuration / paragraphs.length;

    const duration =
      index === paragraphs.length - 1
        ? Math.max(3, targetDuration - allocatedDuration)
        : Math.max(3, proportionalDuration);

    allocatedDuration += duration;

    const visuals = selectVisuals(paragraph, index);

    return {
      id: `scene-${String(index + 1).padStart(2, "0")}`,
      title: `Adegan ${index + 1}`,
      narration: paragraph,
      duration,
      background: visuals.background,
      camera:
        index === 0
          ? "wide"
          : index % 3 === 0
            ? "close-up"
            : "medium",
      transition: index === 0 ? "fade" : "cut", // eslint-disable-line @remotion/non-pure-animation -- metadata adegan
      characters: [
        {
          characterId: visuals.characterId,
          expression: selectExpression(paragraph),
          pose: selectPose(paragraph),
          x: 420,
          y: 850,
          scale: 1.5,
        },
      ],
      objects: visuals.objects.map((assetId, objectIndex) => ({
        assetId,
        x: 570 + objectIndex * 125,
        y: 850,
        scale: 1,
      })),
    };
  });

  const generated = generateScenes(buildStoryboard(scenes), {
    fps: request.fps ?? 30,
    strict: true,
  });

  errors.push(...generated.errors);
  warnings.push(...generated.warnings);

  if (generated.scenes.length !== scenes.length) {
    warnings.push(
      "Sebagian adegan tidak dapat diproses. Periksa katalog karakter dan aset."
    );
  }

  return {
    title,
    theme,
    narration,
    scenes,
    totalDuration: generated.totalDuration,
    errors,
    warnings,
  };
};
