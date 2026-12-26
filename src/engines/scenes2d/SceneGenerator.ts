import { getCharacter } from "../characters/CharacterCatalog";
import { getAsset } from "../assets2d/AssetCatalog";
import type {
  SceneInput,
  ScenePlan,
  SceneGenerationResult,
  SceneGeneratorConfig,
} from "./SceneTypes";

const DEFAULT_FPS = 30;

export const generateScenes = (
  inputs: SceneInput[],
  config: SceneGeneratorConfig = {}
): SceneGenerationResult => {
  const fps = config.fps ?? DEFAULT_FPS;
  const defaultDuration = config.defaultDuration ?? 5;
  const strict = config.strict ?? true;

  const errors: string[] = [];
  const warnings: string[] = [];
  const scenes: ScenePlan[] = [];

  if (!Number.isFinite(fps) || fps <= 0) {
    return {
      scenes: [],
      totalFrames: 0,
      totalDuration: 0,
      errors: ["FPS harus berupa angka positif."],
      warnings,
    };
  }

  if (!inputs.length) {
    return {
      scenes: [],
      totalFrames: 0,
      totalDuration: 0,
      errors: ["Cerita belum memiliki adegan."],
      warnings,
    };
  }

  const sceneIds = new Set<string>();
  let currentFrame = 0;

  for (const input of inputs) {
    const prefix = `Adegan "${input.title || input.id}"`;

    if (!input.id || sceneIds.has(input.id)) {
      errors.push(`${prefix}: ID kosong atau duplikat.`);
      continue;
    }

    sceneIds.add(input.id);

    const duration =
      Number.isFinite(input.duration) && input.duration > 0
        ? input.duration
        : defaultDuration;

    if (duration !== input.duration) {
      warnings.push(`${prefix}: durasi memakai nilai default ${defaultDuration} detik.`);
    }

    const background = getAsset(input.background);

    if (!background) {
      errors.push(`${prefix}: latar "${input.background}" tidak ditemukan.`);
      continue;
    }

    const characters = input.characters ?? [];
    const objects = input.objects ?? [];

    const validCharacters = characters.filter((item) => {
      const found = getCharacter(item.characterId);

      if (!found) {
        errors.push(`${prefix}: karakter "${item.characterId}" tidak ditemukan.`);
      }

      return Boolean(found);
    });

    const validObjects = objects.filter((item) => {
      const found = getAsset(item.assetId);

      if (!found) {
        errors.push(`${prefix}: objek "${item.assetId}" tidak ditemukan.`);
      }

      return Boolean(found);
    });

    if (strict && (
      validCharacters.length !== characters.length ||
      validObjects.length !== objects.length
    )) {
      continue;
    }

    const durationFrames = Math.max(1, Math.round(duration * fps));

    const scene: ScenePlan = {
      ...input,
      duration,
      camera: input.camera ?? "wide",
      transition: input.transition ?? "cut", // eslint-disable-line @remotion/non-pure-animation -- metadata adegan
      characters: validCharacters,
      objects: validObjects,
      startFrame: currentFrame,
      endFrame: currentFrame + durationFrames,
      durationFrames,
      resolved: {
        background: background.id,
        characters: validCharacters,
        objects: validObjects,
      },
    };

    scenes.push(scene);
    currentFrame += durationFrames;
  }

  return {
    scenes,
    totalFrames: currentFrame,
    totalDuration: currentFrame / fps,
    errors,
    warnings,
  };
};
