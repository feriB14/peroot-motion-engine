import { VideoProject } from "./VideoTypes";

export type ProjectConfig = {
  id: string;
  name: string;
  version: string;
  createdAt: string;
  updatedAt: string;

  width: number;
  height: number;
  fps: number;

  format: "mp4";
  codec: "h264" | "h265";

  video: VideoProject;

  metadata?: Record<string, unknown>;
};
