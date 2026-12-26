import { ProjectConfig } from "./ProjectTypes";

export const validateProjectConfig = (
  config: ProjectConfig
): string[] => {
  const errors: string[] = [];

  if (!config.id) {
    errors.push("Project ID is required");
  }

  if (!config.name) {
    errors.push("Project name is required");
  }

  if (config.width <= 0 || config.height <= 0) {
    errors.push("Invalid resolution");
  }

  if (config.fps <= 0) {
    errors.push("Invalid FPS");
  }

  if (!["h264", "h265"].includes(config.codec)) {
    errors.push("Unsupported codec");
  }

  if (config.format !== "mp4") {
    errors.push("Unsupported format");
  }

  return errors;
};

export const getProjectDuration = (
  config: ProjectConfig
): number => {
  const totalFrames =
    config.video.scenes.reduce(
      (total, scene) =>
        total + scene.durationFrames,
      0
    );

  return totalFrames / config.fps;
};

export const updateProjectTimestamp = (
  config: ProjectConfig
): ProjectConfig => {
  return {
    ...config,
    updatedAt: new Date().toISOString(),
  };
};
