import {ShapeConfig} from "./ShapeTypes";

export const SHAPE_PRESETS: Record<string, ShapeConfig> = {
  bluePanel: {
    type: "roundedRect",
    width: 300,
    height: 150,
    radius: 18,
    fill: "#101f38",
    stroke: "#168bff",
    strokeWidth: 2,
  },

  neonCircle: {
    type: "circle",
    width: 120,
    height: 120,
    fill: "#071b35",
    stroke: "#00c8ff",
    strokeWidth: 3,
  },

  documentaryDivider: {
    type: "line",
    width: 400,
    height: 0,
    stroke: "#d9d9d9",
    strokeWidth: 2,
  },

  goldStar: {
    type: "star",
    width: 120,
    height: 120,
    sides: 5,
    innerRadius: 0.45,
    fill: "#ffc857",
    stroke: "#ffffff",
    strokeWidth: 1,
  },

  gradientPanel: {
    type: "roundedRect",
    width: 400,
    height: 200,
    radius: 20,
    gradient: {
      from: "#087cff",
      to: "#07152d",
      angle: 135,
    },
  },
};
