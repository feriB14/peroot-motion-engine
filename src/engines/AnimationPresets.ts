import {
  AnimationConfig,
} from "./AnimationTypes";

export const ANIMATION_PRESETS: Record<
  string,
  AnimationConfig
> = {
  fadeIn: {
    type: "fadeIn",
    durationFrames: 30,
  },

  fadeOut: {
    type: "fadeOut",
    durationFrames: 30,
  },

  slideLeft: {
    type: "slideLeft",
    durationFrames: 35,
    intensity: 300,
  },

  slideRight: {
    type: "slideRight",
    durationFrames: 35,
    intensity: 300,
  },

  slideUp: {
    type: "slideUp",
    durationFrames: 35,
    intensity: 200,
  },

  slideDown: {
    type: "slideDown",
    durationFrames: 35,
    intensity: 200,
  },

  zoomIn: {
    type: "zoomIn",
    durationFrames: 40,
  },

  zoomOut: {
    type: "zoomOut",
    durationFrames: 40,
  },

  bounce: {
    type: "bounce",
    durationFrames: 45,
    intensity: 80,
  },

  float: {
    type: "float",
    durationFrames: 90,
    intensity: 25,
    repeat: true,
  },

  shake: {
    type: "shake",
    durationFrames: 20,
    intensity: 15,
  },

  pulse: {
    type: "pulse",
    durationFrames: 60,
    intensity: 0.12,
    repeat: true,
  },

  rotate: {
    type: "rotate",
    durationFrames: 45,
    intensity: 360,
  },
};
