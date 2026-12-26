import {LayerConfig} from "./LayerTypes";

export const LayerPresets: Record<string, Partial<LayerConfig>> = {
  background: {
    name: "Background",
    zIndex: 0,
    opacity: 1,
    blendMode: "normal",
  },

  atmosphere: {
    name: "Atmosphere",
    zIndex: 10,
    opacity: 0.65,
    blendMode: "screen",
    pointerEvents: "none",
  },

  illustration: {
    name: "Illustration",
    zIndex: 20,
    opacity: 1,
    blendMode: "normal",
  },

  foreground: {
    name: "Foreground",
    zIndex: 30,
    opacity: 1,
    blendMode: "normal",
  },

  title: {
    name: "Title",
    zIndex: 40,
    opacity: 1,
    blendMode: "normal",
  },

  lightOverlay: {
    name: "Light Overlay",
    zIndex: 50,
    opacity: 0.5,
    blendMode: "screen",
    pointerEvents: "none",
  },

  darkOverlay: {
    name: "Dark Overlay",
    zIndex: 60,
    opacity: 0.4,
    blendMode: "multiply",
    pointerEvents: "none",
  },
};
