import React from "react";
import { Composition, staticFile } from "remotion";
import { SVGTest } from "./components/SVGTest";
import { VideoRenderer } from "./engines/VideoRenderer";
import type { VideoProject } from "./engines/VideoTypes";

const demoProject: VideoProject = {
  id: "peroot-demo",
  title: "PERoot Motion Engine",
  description: "Video demonstrasi animasi dan audio PERoot.",
  width: 1280,
  height: 720,
  fps: 30,

  scenes: [
    {
      id: "intro",
      name: "Pembukaan",
      durationFrames: 150,
      background: "#071426",
      elements: [
        {
          id: "intro-accent",
          type: "shape",
          x: 110,
          y: 220,
          width: 12,
          height: 180,
          fill: "#00D9FF",
          radius: 6,
        },
        {
          id: "intro-title",
          type: "text",
          text: "PERoot",
          x: 155,
          y: 245,
          width: 950,
          fontSize: 100,
          fontWeight: 800,
          color: "#FFFFFF",
        },
        {
          id: "intro-subtitle",
          type: "text",
          text: "MOTION ENGINE",
          x: 165,
          y: 365,
          width: 900,
          fontSize: 42,
          fontWeight: 700,
          color: "#00D9FF",
        },
        {
          id: "intro-description",
          type: "text",
          text: "CREATE  •  ANIMATE  •  RENDER",
          x: 165,
          y: 455,
          width: 900,
          fontSize: 23,
          color: "#B7C9DE",
        },
      ],
    },
    {
      id: "technology",
      name: "Teknologi",
      durationFrames: 150,
      background: "#101C32",
      elements: [
        {
          id: "tech-label",
          type: "text",
          text: "THE TECHNOLOGY",
          x: 100,
          y: 125,
          width: 1000,
          fontSize: 26,
          color: "#00D9FF",
          fontWeight: 700,
        },
        {
          id: "tech-title",
          type: "text",
          text: "Dibangun dengan teknologi modern",
          x: 100,
          y: 210,
          width: 1080,
          fontSize: 55,
          fontWeight: 800,
          color: "#FFFFFF",
        },
        {
          id: "tech-react",
          type: "text",
          text: "REACT",
          x: 130,
          y: 365,
          width: 300,
          fontSize: 42,
          fontWeight: 700,
          color: "#61DAFB",
        },
        {
          id: "tech-remotion",
          type: "text",
          text: "REMOTION",
          x: 475,
          y: 365,
          width: 350,
          fontSize: 42,
          fontWeight: 700,
          color: "#FFFFFF",
        },
        {
          id: "tech-typescript",
          type: "text",
          text: "TYPESCRIPT",
          x: 850,
          y: 365,
          width: 350,
          fontSize: 42,
          fontWeight: 700,
          color: "#3178C6",
        },
        {
          id: "tech-description",
          type: "text",
          text: "Satu engine untuk mengolah ide menjadi video.",
          x: 130,
          y: 465,
          width: 1000,
          fontSize: 28,
          color: "#B7C9DE",
        },
      ],
    },
    {
      id: "outro",
      name: "Penutup",
      durationFrames: 150,
      background: "#071426",
      elements: [
        {
          id: "outro-line",
          type: "shape",
          x: 350,
          y: 235,
          width: 580,
          height: 5,
          fill: "#00D9FF",
          radius: 3,
        },
        {
          id: "outro-title",
          type: "text",
          text: "IDE MENJADI GERAK",
          x: 100,
          y: 285,
          width: 1080,
          fontSize: 65,
          fontWeight: 800,
          color: "#FFFFFF",
          textAlign: "center",
        },
        {
          id: "outro-subtitle",
          type: "text",
          text: "PERoot Motion Engine",
          x: 150,
          y: 390,
          width: 980,
          fontSize: 38,
          color: "#00D9FF",
          textAlign: "center",
        },
        {
          id: "outro-footer",
          type: "text",
          text: "AUTOMATED MOTION GRAPHICS",
          x: 150,
          y: 475,
          width: 980,
          fontSize: 23,
          color: "#B7C9DE",
          textAlign: "center",
        },
      ],
    },
  ],

  audios: [
    {
      id: "demo-music",
      src: staticFile("peroot-demo-music.wav"),
      category: "music",
      startFrame: 0,
      durationFrames: 450,
      volume: 1,
      fadeInFrames: 35,
      fadeOutFrames: 45,
    },
  ],

  audioMixer: {
    masterVolume: 1,
    musicVolume: 0.38,
    narrationVolume: 1,
    muted: false,
  },

  narration: {
    enabled: true,
    defaultVolume: 1,
    segments: [
      {
        id: "demo-narration",
        src: staticFile("peroot-demo-narration.wav"),
        text: "Kenalkan PERoot Motion Engine. Mesin grafis gerak untuk mengubah ide menjadi video. Dibangun menggunakan React, Remotion, dan TypeScript. Dari ide sederhana menjadi karya visual.",
        startFrame: 0,
        durationFrames: 450,
        volume: 1,
      },
    ],
  },
};

export const MyComposition: React.FC = () => (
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
      durationInFrames={450}
      fps={30}
      width={1280}
      height={720}
      defaultProps={{ project: demoProject }}
      calculateMetadata={({ props }) => ({
        durationInFrames: props.project.scenes.reduce(
          (total, scene) => total + scene.durationFrames,
          0
        ),
        fps: props.project.fps,
        width: props.project.width,
        height: props.project.height,
      })}
    />
  </>
);
