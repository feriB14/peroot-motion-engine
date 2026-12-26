import React from "react";
import { Composition } from "remotion";
import { SVGTest } from "./components/SVGTest";
import { VideoRenderer } from "./engines/VideoRenderer";
import type { VideoProject } from "./engines/VideoTypes";

const defaultVideoProject: VideoProject = {
  id: "peroot-default-project",
  title: "PERoot Video",
  width: 1280,
  height: 720,
  fps: 30,
  scenes: [
    {
      id: "scene-1",
      name: "Scene 1",
      durationFrames: 150,
      background: "#101827",
      elements: [],
    },
  ],
};

export const MyComposition: React.FC = () => {
  return (
    <>
      <Composition
        id="PERoot-SVG-Test"
        component={SVGTest}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={720}
      />

      <Composition
        id="PERoot-Video"
        component={VideoRenderer}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{
          project: defaultVideoProject,
        }}
        calculateMetadata={({ props }) => {
          const project = props.project;

          const durationInFrames = Math.max(
            1,
            project.scenes.reduce(
              (total, scene) =>
                total + Math.max(1, Math.floor(scene.durationFrames || 1)),
              0
            )
          );

          return {
            durationInFrames,
            fps: project.fps,
            width: project.width,
            height: project.height,
          };
        }}
      />
    </>
  );
};
