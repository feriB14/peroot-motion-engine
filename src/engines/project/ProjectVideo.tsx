import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SceneRenderer } from "../scenes2d/SceneRenderer";
import type { VideoProject } from "./ProjectTypes";

export interface ProjectVideoProps {
  project: VideoProject;
}

export const ProjectVideo: React.FC<ProjectVideoProps> = ({
  project,
}) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();

  const scene = project.scenes.find(
    (item) =>
      frame >= item.startFrame &&
      frame < item.endFrame
  );

  if (!scene) {
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
      >
        <rect
          width={width}
          height={height}
          fill="#101827"
        />
      </svg>
    );
  }

  return (
    <SceneRenderer
      scene={scene}
      frame={frame}
      fps={fps}
      width={width}
      height={height}
    />
  );
};
