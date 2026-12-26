import {
  TransitionConfig,
} from "./TransitionTypes";

export const TRANSITION_PRESETS: Record<
  string,
  TransitionConfig
> = {
  fade: {
    type: "fade",
    durationFrames: 30,
  },

  slideLeft: {
    type: "slide",
    direction: "left",
    durationFrames: 30,
  },

  slideRight: {
    type: "slide",
    direction: "right",
    durationFrames: 30,
  },

  slideUp: {
    type: "slide",
    direction: "up",
    durationFrames: 30,
  },

  slideDown: {
    type: "slide",
    direction: "down",
    durationFrames: 30,
  },

  zoomIn: {
    type: "zoom",
    durationFrames: 40,
  },

  wipeLeft: {
    type: "wipe",
    direction: "left",
    durationFrames: 30,
  },

  wipeRight: {
    type: "wipe",
    direction: "right",
    durationFrames: 30,
  },

  rotate: {
    type: "rotate",
    durationFrames: 40,
  },

  blur: {
    type: "blur",
    durationFrames: 30,
  },
};
