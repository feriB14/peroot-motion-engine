import {
  DepthAnimation,
  DepthSceneConfig,
  DepthTransform,
} from "./DepthTypes";

export const DEPTH_SCENE_PRESETS: Record<string, DepthSceneConfig> = {
  documentary: {
    perspective: 1200,
    perspectiveOrigin: "50% 50%",
    preserve3d: true,
  },

  cinematic: {
    perspective: 900,
    perspectiveOrigin: "50% 45%",
    preserve3d: true,
  },

  futuristic: {
    perspective: 700,
    perspectiveOrigin: "50% 50%",
    preserve3d: true,
  },

  dramatic: {
    perspective: 500,
    perspectiveOrigin: "50% 50%",
    preserve3d: true,
  },
};

export const DEPTH_ANIMATION_PRESETS: Record<string, DepthAnimation> = {
  pushForward: {
    from: {z: -500, scale: 0.7, opacity: 0},
    to: {z: 0, scale: 1, opacity: 1},
    durationFrames: 60,
  },

  pullBackward: {
    from: {z: 0, scale: 1, opacity: 1},
    to: {z: -500, scale: 0.7, opacity: 0},
    durationFrames: 60,
  },

  rotateReveal: {
    from: {
      rotateY: -80,
      z: -200,
      opacity: 0,
    },
    to: {
      rotateY: 0,
      z: 0,
      opacity: 1,
    },
    durationFrames: 75,
  },

  flipIn: {
    from: {
      rotateX: -90,
      opacity: 0,
    },
    to: {
      rotateX: 0,
      opacity: 1,
    },
    durationFrames: 60,
  },

  floatForward: {
    from: {
      z: -100,
      y: 30,
      scale: 0.9,
    },
    to: {
      z: 100,
      y: -30,
      scale: 1.1,
    },
    durationFrames: 90,
  },
};

export const DEPTH_TRANSFORM_PRESETS: Record<string, DepthTransform> = {
  background: {
    z: -400,
    scale: 1.4,
  },

  midground: {
    z: 0,
    scale: 1,
  },

  foreground: {
    z: 250,
    scale: 0.85,
  },

  tiltedLeft: {
    rotateY: 25,
    rotateX: -5,
  },

  tiltedRight: {
    rotateY: -25,
    rotateX: 5,
  },
};
