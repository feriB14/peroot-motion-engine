import {KineticTextConfig} from "./KineticTextTypes";

export const KINETIC_TEXT_PRESETS: Record<string, Partial<KineticTextConfig>> = {
  documentaryTitle: {
    fontSize: 76,
    fontWeight: 800,
    color: "#ffffff",
    letterSpacing: 2,
    animation: "slideUp",
    animationDuration: 24,
    stagger: 0,
    split: "none",
    shadow: "0 4px 20px rgba(0,0,0,0.6)",
  },

  characterReveal: {
    fontSize: 64,
    fontWeight: 700,
    color: "#ffffff",
    animation: "fade",
    animationDuration: 18,
    stagger: 2,
    split: "character",
  },

  wordReveal: {
    fontSize: 54,
    fontWeight: 600,
    color: "#ffffff",
    animation: "slideUp",
    animationDuration: 20,
    stagger: 5,
    split: "word",
  },

  futuristicTitle: {
    fontSize: 72,
    fontWeight: 800,
    color: "#ffffff",
    letterSpacing: 4,
    animation: "blur",
    animationDuration: 30,
    split: "none",
    outline: "#00c8ff",
    outlineWidth: 0.5,
  },

  cinematicCaption: {
    fontSize: 32,
    fontWeight: 500,
    color: "#eeeeee",
    animation: "fade",
    animationDuration: 20,
    split: "none",
  },
};
