import {MapStyle} from "./MapTypes";

export const MAP_PRESETS: Record<string, MapStyle> = {
  documentary: {
    background: "#101820",
    landColor: "#52616B",
    waterColor: "#142B3A",
    borderColor: "#AAB7C4",
    gridColor: "#607D8B",
    showGrid: true,
    showCompass: true,
  },

  historical: {
    background: "#2B2118",
    landColor: "#B99B72",
    waterColor: "#3D5964",
    borderColor: "#E0C49A",
    gridColor: "#D8BD91",
    showGrid: false,
    showCompass: true,
  },

  futuristic: {
    background: "#050B18",
    landColor: "#102A43",
    waterColor: "#071B2B",
    borderColor: "#00E5FF",
    gridColor: "#00A8CC",
    showGrid: true,
    showCompass: true,
  },

  satellite: {
    background: "#101A17",
    landColor: "#334C3B",
    waterColor: "#123B52",
    borderColor: "#B0BEC5",
    gridColor: "#78909C",
    showGrid: false,
    showCompass: false,
  },

  monochrome: {
    background: "#111111",
    landColor: "#444444",
    waterColor: "#202020",
    borderColor: "#DDDDDD",
    gridColor: "#666666",
    showGrid: true,
    showCompass: false,
  },
};
