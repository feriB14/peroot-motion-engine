import {InfographicConfig} from "./InfographicTypes";

export const INFOGRAPHIC_PRESETS: Record<string, Partial<InfographicConfig>> = {
  documentaryBar: {
    type: "bar",
    color: "#29B6F6",
    backgroundColor: "#101820",
    textColor: "#FFFFFF",
    showLabels: true,
    showValues: true,
    gap: 18,
  },

  historicalLine: {
    type: "line",
    color: "#FFD166",
    backgroundColor: "#101820",
    textColor: "#FFFFFF",
    showLabels: true,
    showValues: true,
    strokeWidth: 4,
  },

  distributionPie: {
    type: "pie",
    backgroundColor: "#101820",
    textColor: "#FFFFFF",
    showLabels: true,
  },

  futuristicDonut: {
    type: "donut",
    color: "#00E5FF",
    backgroundColor: "#101820",
    textColor: "#FFFFFF",
    showLabels: true,
    strokeWidth: 28,
  },

  statisticCounter: {
    type: "counter",
    color: "#00E5FF",
    textColor: "#FFFFFF",
    backgroundColor: "transparent",
    durationFrames: 60,
  },

  progressBlue: {
    type: "progress",
    color: "#00E5FF",
    secondaryColor: "#263746",
    textColor: "#FFFFFF",
    durationFrames: 45,
  },

  historicalTimeline: {
    type: "timeline",
    color: "#FFD166",
    textColor: "#FFFFFF",
    backgroundColor: "transparent",
    showLabels: true,
  },

  comparisonBlue: {
    type: "comparison",
    color: "#29B6F6",
    secondaryColor: "#FF7043",
    textColor: "#FFFFFF",
    showLabels: true,
    showValues: true,
  },
};
