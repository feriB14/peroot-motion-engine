import type { VideoProject } from "../VideoTypes";
import type {
  CompositionValidation,
  VideoComposition,
} from "./CompositionTypes";

export function validateVideoProject(
  project: VideoProject
): CompositionValidation {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!project.id?.trim()) errors.push("Project ID kosong.");
  if (!project.title?.trim()) warnings.push("Judul proyek belum diisi.");

  if (!Number.isFinite(project.width) || project.width <= 0) {
    errors.push("Lebar video tidak valid.");
  }

  if (!Number.isFinite(project.height) || project.height <= 0) {
    errors.push("Tinggi video tidak valid.");
  }

  if (!Number.isFinite(project.fps) || project.fps <= 0) {
    errors.push("FPS tidak valid.");
  }

  if (!Array.isArray(project.scenes) || project.scenes.length === 0) {
    errors.push("Proyek belum memiliki scene.");
  }

  const sceneIds = new Set<string>();

  for (const [sceneIndex, scene] of (project.scenes ?? []).entries()) {
    if (!scene.id?.trim()) {
      errors.push(`Scene ${sceneIndex + 1} tidak memiliki ID.`);
    } else if (sceneIds.has(scene.id)) {
      errors.push(`ID scene duplikat: ${scene.id}`);
    } else {
      sceneIds.add(scene.id);
    }

    if (
      !Number.isFinite(scene.durationFrames) ||
      scene.durationFrames <= 0
    ) {
      errors.push(`Durasi scene ${scene.id} tidak valid.`);
    }

    if (!Array.isArray(scene.elements)) {
      errors.push(`Elemen scene ${scene.id} tidak valid.`);
      continue;
    }

    const elementIds = new Set<string>();

    for (const element of scene.elements) {
      if (!element.id?.trim()) {
        errors.push(`Elemen tanpa ID di scene ${scene.id}.`);
      } else if (elementIds.has(element.id)) {
        errors.push(
          `ID elemen ${element.id} duplikat di scene ${scene.id}.`
        );
      } else {
        elementIds.add(element.id);
      }

      if (
        element.startFrame !== undefined &&
        (!Number.isFinite(element.startFrame) ||
          element.startFrame < 0)
      ) {
        errors.push(`Start frame elemen ${element.id} tidak valid.`);
      }

      if (
        element.durationFrames !== undefined &&
        (!Number.isFinite(element.durationFrames) ||
          element.durationFrames <= 0)
      ) {
        errors.push(`Durasi elemen ${element.id} tidak valid.`);
      }
    }

    if (Array.isArray(scene.elements) && scene.elements.length === 0) {
      warnings.push(`Scene ${scene.id} belum memiliki elemen.`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

export function validateComposition(
  composition: VideoComposition
): CompositionValidation {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!Number.isFinite(composition.width) || composition.width <= 0) {
    errors.push("Lebar komposisi tidak valid.");
  }

  if (!Number.isFinite(composition.height) || composition.height <= 0) {
    errors.push("Tinggi komposisi tidak valid.");
  }

  if (!Number.isFinite(composition.fps) || composition.fps <= 0) {
    errors.push("FPS komposisi tidak valid.");
  }

  if (composition.durationFrames <= 0) {
    errors.push("Durasi komposisi harus lebih dari nol.");
  }

  if (composition.scenes.length === 0) {
    errors.push("Komposisi tidak memiliki scene.");
  }

  for (const scene of composition.scenes) {
    if (scene.endFrame <= scene.startFrame) {
      errors.push(`Rentang scene ${scene.id} tidak valid.`);
    }

    for (const layer of scene.layers) {
      if (layer.endFrame <= layer.startFrame) {
        errors.push(`Rentang layer ${layer.id} tidak valid.`);
      }
    }
  }

  return { valid: errors.length === 0, errors, warnings };
}
