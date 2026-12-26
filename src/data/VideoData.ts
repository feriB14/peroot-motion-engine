import {
  VideoProject,
} from "../engines/VideoTypes";

export const sampleVideo: VideoProject = {
  id: "peroot-video-001",

  title: "Legenda Gunung Kelud",

  description:
    "Video dokumenter legenda dari Jawa Timur",

  width: 1280,
  height: 720,
  fps: 30,

  scenes: [
    {
      id: "scene-001",
      name: "Pembukaan",
      durationFrames: 150,
      background: "#07111F",
      transitionIn: "fade",
      transitionDuration: 30,

      elements: [
        {
          id: "title-001",
          type: "text",
          text: "LEGENDA GUNUNG KELUD",
          x: 140,
          y: 280,
          width: 1000,
          fontSize: 58,
          fontWeight: 800,
          color: "#FFFFFF",
          textAlign: "center",
          animation: "fade",
          animationDuration: 45,
        },
        {
          id: "subtitle-001",
          type: "text",
          text: "Kisah dari Jawa Timur",
          x: 140,
          y: 370,
          width: 1000,
          fontSize: 30,
          color: "#00D4FF",
          textAlign: "center",
          animation: "slide",
          animationDuration: 35,
        },
      ],
    },

    {
      id: "scene-002",
      name: "Awal Cerita",
      durationFrames: 180,
      background: "#101D30",
      transitionIn: "fade",
      transitionDuration: 25,

      elements: [
        {
          id: "narration-001",
          type: "text",
          text:
            "Dahulu kala, terdapat sebuah kerajaan di wilayah Jawa Timur.",
          x: 100,
          y: 280,
          width: 1080,
          fontSize: 38,
          color: "#FFFFFF",
          textAlign: "center",
          animation: "typewriter",
          animationDuration: 100,
        },
      ],
    },
  ],

  audios: [],
};
