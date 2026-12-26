import {
  TextConfig,
} from "./TextTypes";

export const TEXT_PRESETS: Record<
  string,
  Partial<TextConfig>
> = {
  documentaryTitle: {
    fontSize: 64,
    fontWeight: 800,
    color: "#FFFFFF",
    textAlign: "center",
    animation: "fade",
    animationDuration: 45,
  },

  documentarySubtitle: {
    fontSize: 30,
    fontWeight: 400,
    color: "#B8C7D9",
    textAlign: "center",
    animation: "slide",
    animationDuration: 35,
  },

  historyHeading: {
    fontSize: 52,
    fontWeight: 700,
    color: "#FFD27D",
    textAlign: "left",
    animation: "fade",
    animationDuration: 30,
  },

  narration: {
    fontSize: 32,
    fontWeight: 400,
    color: "#FFFFFF",
    textAlign: "left",
    lineHeight: 1.5,
    animation: "fade",
    animationDuration: 20,
  },

  cinematicCaption: {
    fontSize: 28,
    fontWeight: 600,
    color: "#FFFFFF",
    textAlign: "center",
    animation: "zoom",
    animationDuration: 25,
  },

  typewriter: {
    fontSize: 32,
    fontWeight: 400,
    color: "#FFFFFF",
    textAlign: "left",
    animation: "typewriter",
    animationDuration: 90,
  },
};
