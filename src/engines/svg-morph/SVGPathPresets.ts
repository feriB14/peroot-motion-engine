import {SVGPathConfig} from "./SVGPathTypes";

export const SVGPathPresets: Record<string, SVGPathConfig> = {
  lineDraw: {
    fromPath: "M 100 360 L 1180 360",
    durationFrames: 60,
    draw: true,
    morph: false,
    stroke: "#00D9FF",
    strokeWidth: 5,
    fill: "none",
  },

  circleToSquare: {
    fromPath:
      "M 640 100 C 780 100 900 220 900 360 C 900 500 780 620 640 620 C 500 620 380 500 380 360 C 380 220 500 100 640 100 Z",
    toPath:
      "M 400 160 C 400 160 880 160 880 160 C 880 160 880 560 880 560 C 880 560 400 560 400 560 C 400 560 400 160 400 160 Z",
    durationFrames: 90,
    morph: true,
    stroke: "#00D9FF",
    strokeWidth: 5,
    fill: "#00D9FF22",
  },

  waveMorph: {
    fromPath:
      "M 100 360 C 300 100 500 100 640 360 C 780 620 980 620 1180 360",
    toPath:
      "M 100 360 C 300 620 500 620 640 360 C 780 100 980 100 1180 360",
    durationFrames: 120,
    morph: true,
    stroke: "#00CFFF",
    strokeWidth: 7,
    fill: "none",
  },

  triangleMorph: {
    fromPath:
      "M 640 100 L 1000 580 L 280 580 Z",
    toPath:
      "M 640 580 L 1000 100 L 280 100 Z",
    durationFrames: 90,
    morph: true,
    stroke: "#FFB000",
    strokeWidth: 5,
    fill: "#FFB00022",
  },
};
