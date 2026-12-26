import type { VideoProject } from "../VideoTypes";
import type {
  AudioExportConfig,
  AudioExportTrack,
  AudioExportManifest as Manifest,
} from "./AudioExportTypes";

export const createAudioExportManifest = (
  project: VideoProject,
  config: AudioExportConfig,
  tracks: AudioExportTrack[]
): Manifest => {
  const totalFrames = project.scenes.reduce(
    (sum, scene) => sum + Math.max(1, scene.durationFrames),
    0
  );

  return {
    projectId: project.id,
    fps: project.fps,
    totalFrames,
    durationSeconds: totalFrames / project.fps,
    config: { ...config },
    tracks: tracks.map((track) => ({ ...track })),
    createdAt: new Date().toISOString(),
  };
};
