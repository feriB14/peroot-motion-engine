import { ProjectConfig } from "./ProjectTypes";
import { VideoProject } from "./VideoTypes";

export const createProjectConfig = (
  video: VideoProject
): ProjectConfig => {
  const now = new Date().toISOString();

  return {
    id: video.id,
    name: video.title,
    version: "1.0.0",

    createdAt: now,
    updatedAt: now,

    width: video.width,
    height: video.height,
    fps: video.fps,

    format: "mp4",
    codec: "h264",

    video,

    metadata: {
      engine: "PERoot Motion Engine",
      platform: "Remotion",
    },
  };
};
