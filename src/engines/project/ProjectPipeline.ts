import { createStory } from "../story/StoryEngine";
import { generateScenes } from "../scenes2d/SceneGenerator";
import type {
  ProjectBuildRequest,
  ProjectBuildResult,
  VideoProjectConfig,
} from "./ProjectTypes";

const getConfig = (
  format: VideoProjectConfig["format"],
  fps: number
): VideoProjectConfig => {
  const dimensions = {
    portrait: { width: 1080, height: 1920 },
    landscape: { width: 1920, height: 1080 },
    square: { width: 1080, height: 1080 },
  };

  return {
    ...dimensions[format],
    fps,
    format,
  };
};

const createProjectId = (title: string): string => {
  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);

  return slug || "peroot-project";
};

export const buildVideoProject = (
  request: ProjectBuildRequest
): ProjectBuildResult => {
  const errors: string[] = [];
  const warnings: string[] = [];

  const fps = request.fps ?? 30;
  const format = request.format ?? "portrait";

  if (!Number.isFinite(fps) || fps <= 0 || fps > 120) {
    return {
      success: false,
      errors: ["FPS harus antara 1 sampai 120."],
      warnings,
    };
  }

  const story = createStory({
    title: request.title,
    theme: request.theme,
    narration: request.narration,
    targetDuration: request.targetDuration ?? 60,
    fps,
  });

  errors.push(...story.errors);
  warnings.push(...story.warnings);

  if (errors.length) {
    return { success: false, errors, warnings };
  }

  const timeline = generateScenes(story.scenes, {
    fps,
    strict: true,
  });

  errors.push(...timeline.errors);
  warnings.push(...timeline.warnings);

  if (!timeline.scenes.length || errors.length) {
    return { success: false, errors, warnings };
  }

  if (timeline.scenes.length !== story.scenes.length) {
    errors.push("Jumlah adegan yang berhasil diproses tidak lengkap.");
    return { success: false, errors, warnings };
  }

  const config = getConfig(format, fps);

  return {
    success: true,
    errors,
    warnings,
    project: {
      id: createProjectId(request.title),
      title: story.title,
      theme: story.theme,
      narration: timeline.scenes
        .map((scene) => scene.narration.trim())
        .filter(Boolean)
        .join(" "),
      config,
      scenes: timeline.scenes,
      totalFrames: timeline.totalFrames,
      duration: timeline.totalDuration,
      createdAt: new Date().toISOString(),
    },
  };
};
