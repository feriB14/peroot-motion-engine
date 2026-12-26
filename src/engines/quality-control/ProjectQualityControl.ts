import type { VideoProject } from "../VideoTypes";
import type {
  QualityControlResult,
  QualityIssue,
} from "./QualityControlTypes";

export class ProjectQualityControl {
  validate(project: VideoProject): QualityControlResult {
    const errors: QualityIssue[] = [];
    const warnings: QualityIssue[] = [];

    const error = (
      code: string,
      message: string,
      location?: string
    ) => errors.push({ code, severity: "error", message, location });

    const warning = (
      code: string,
      message: string,
      location?: string
    ) => warnings.push({ code, severity: "warning", message, location });

    if (!project || typeof project !== "object") {
      error("PROJECT_INVALID", "Project tidak valid.");

      return this.result(project, errors, warnings, 0, 0, 0);
    }

    if (!project.id?.trim()) {
      error("PROJECT_ID_EMPTY", "ID project kosong.");
    }

    if (!Number.isFinite(project.width) || project.width <= 0) {
      error("WIDTH_INVALID", "Lebar video tidak valid.");
    }

    if (!Number.isFinite(project.height) || project.height <= 0) {
      error("HEIGHT_INVALID", "Tinggi video tidak valid.");
    }

    if (!Number.isFinite(project.fps) || project.fps <= 0) {
      error("FPS_INVALID", "Frame rate tidak valid.");
    }

    if (!Array.isArray(project.scenes) || project.scenes.length === 0) {
      error("SCENES_EMPTY", "Project tidak memiliki scene.");
      return this.result(project, errors, warnings, 0, 0, 0);
    }

    const sceneIds = new Set<string>();
    const elementIds = new Set<string>();
    let duration = 0;
    let elementCount = 0;

    for (const [sceneIndex, scene] of project.scenes.entries()) {
      const scenePath = `scenes[${sceneIndex}]`;

      if (!scene.id?.trim()) {
        error("SCENE_ID_EMPTY", "ID scene kosong.", scenePath);
      } else if (sceneIds.has(scene.id)) {
        error("SCENE_ID_DUPLICATE", `ID scene duplikat: ${scene.id}`, scenePath);
      } else {
        sceneIds.add(scene.id);
      }

      if (!Number.isFinite(scene.durationFrames) || scene.durationFrames <= 0) {
        error("SCENE_DURATION_INVALID", "Durasi scene harus lebih dari nol.", scenePath);
      } else {
        duration += Math.floor(scene.durationFrames);
      }

      if (!Array.isArray(scene.elements)) {
        error("SCENE_ELEMENTS_INVALID", "Daftar elemen scene tidak valid.", scenePath);
        continue;
      }

      for (const [elementIndex, element] of scene.elements.entries()) {
        elementCount++;
        const elementPath = `${scenePath}.elements[${elementIndex}]`;

        if (!element.id?.trim()) {
          error("ELEMENT_ID_EMPTY", "ID elemen kosong.", elementPath);
        } else if (elementIds.has(element.id)) {
          error("ELEMENT_ID_DUPLICATE", `ID elemen duplikat: ${element.id}`, elementPath);
        } else {
          elementIds.add(element.id);
        }

        const start = element.startFrame ?? 0;
        const elementDuration = element.durationFrames;

        if (!Number.isFinite(start) || start < 0) {
          error("ELEMENT_START_INVALID", "Start frame elemen tidak valid.", elementPath);
        }

        if (
          elementDuration !== undefined &&
          (!Number.isFinite(elementDuration) || elementDuration <= 0)
        ) {
          error("ELEMENT_DURATION_INVALID", "Durasi elemen tidak valid.", elementPath);
        }

        if (
          Number.isFinite(start) &&
          elementDuration !== undefined &&
          start + elementDuration > scene.durationFrames
        ) {
          warning("ELEMENT_EXCEEDS_SCENE", "Elemen melewati durasi scene.", elementPath);
        }
      }
    }

    const audioIds = new Set<string>();
    let audioCount = 0;

    if (Array.isArray(project.audios)) {
      audioCount = project.audios.length;

      for (const [audioIndex, audio] of project.audios.entries()) {
        const audioPath = `audios[${audioIndex}]`;

        if (!audio.id?.trim()) {
          error("AUDIO_ID_EMPTY", "ID audio kosong.", audioPath);
        } else if (audioIds.has(audio.id)) {
          error("AUDIO_ID_DUPLICATE", `ID audio duplikat: ${audio.id}`, audioPath);
        } else {
          audioIds.add(audio.id);
        }

        if (!audio.src?.trim()) {
          error("AUDIO_SOURCE_EMPTY", "Sumber audio kosong.", audioPath);
        }

        const start = audio.startFrame ?? 0;

        if (!Number.isFinite(start) || start < 0) {
          error("AUDIO_START_INVALID", "Start frame audio tidak valid.", audioPath);
        }

        if (
          audio.durationFrames !== undefined &&
          (!Number.isFinite(audio.durationFrames) || audio.durationFrames <= 0)
        ) {
          error("AUDIO_DURATION_INVALID", "Durasi audio tidak valid.", audioPath);
        }

        if (
          audio.volume !== undefined &&
          (!Number.isFinite(audio.volume) || audio.volume < 0 || audio.volume > 1)
        ) {
          warning("AUDIO_VOLUME_RANGE", "Volume audio berada di luar rentang 0–1.", audioPath);
        }

        if (
          audio.playbackRate !== undefined &&
          (!Number.isFinite(audio.playbackRate) || audio.playbackRate <= 0)
        ) {
          error("AUDIO_PLAYBACK_RATE_INVALID", "Playback rate audio tidak valid.", audioPath);
        }

        if (
          Number.isFinite(start) &&
          audio.durationFrames !== undefined &&
          start + audio.durationFrames > duration
        ) {
          warning("AUDIO_EXCEEDS_PROJECT", "Audio melewati durasi proyek.", audioPath);
        }
      }
    }

    if (project.scenes.length > 100) {
      warning("SCENE_COUNT_HIGH", "Jumlah scene lebih dari 100.");
    }

    return this.result(
      project,
      errors,
      warnings,
      duration,
      project.scenes.length,
      elementCount,
      audioCount
    );
  }

  private result(
    project: VideoProject,
    errors: QualityIssue[],
    warnings: QualityIssue[],
    duration: number,
    sceneCount: number,
    elementCount: number,
    audioCount = 0
  ): QualityControlResult {
    return {
      valid: errors.length === 0,
      errors,
      warnings,
      checkedAt: Date.now(),
      projectDurationFrames: duration,
      sceneCount,
      elementCount,
      audioCount,
    };
  }
}
