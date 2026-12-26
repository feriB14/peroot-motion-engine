import {AdvancedMotionConfig} from "./AdvancedMotionTypes";

export const ADVANCED_MOTION_PRESETS: Record<
  string,
  AdvancedMotionConfig
> = {
  smoothReveal: {
    from: {y: 60, opacity: 0},
    to: {y: 0, opacity: 1},
    durationFrames: 45,
    easing: "easeOut",
  },

  cinematicZoom: {
    from: {scale: 0.7, opacity: 0},
    to: {scale: 1, opacity: 1},
    durationFrames: 60,
    easing: "cubic",
  },

  dramaticEntrance: {
    from: {x: -300, opacity: 0},
    to: {x: 0, opacity: 1},
    durationFrames: 50,
    easing: "back",
  },

  elasticEntrance: {
    from: {scale: 0, opacity: 0},
    to: {scale: 1, opacity: 1},
    durationFrames: 60,
    easing: "elastic",
  },

  bounceEntrance: {
    from: {y: -200, opacity: 0},
    to: {y: 0, opacity: 1},
    durationFrames: 60,
    easing: "bounce",
  },

  rotateReveal: {
    from: {rotateY: -90, opacity: 0},
    to: {rotateY: 0, opacity: 1},
    durationFrames: 60,
    easing: "easeOut",
  },

  springEntrance: {
    from: {y: 150, scale: 0.8, opacity: 0},
    to: {y: 0, scale: 1, opacity: 1},
    durationFrames: 60,
    easing: "spring",
    springConfig: {
      damping: 12,
      stiffness: 120,
      mass: 1,
    },
  },

  anticipation: {
    from: {x: 0, scale: 1},
    to: {x: 20, scale: 0.92},
    durationFrames: 12,
    easing: "easeInOut",
  },

  overshoot: {
    from: {scale: 0.8},
    to: {scale: 1},
    durationFrames: 40,
    easing: "back",
  },

  followThrough: {
    from: {rotateZ: -8},
    to: {rotateZ: 0},
    durationFrames: 35,
    easing: "elastic",
  },

  fadeOut: {
    from: {opacity: 1},
    to: {opacity: 0},
    durationFrames: 30,
    easing: "easeIn",
  },
};
