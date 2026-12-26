import {MotionPathConfig} from "./MotionPathTypes";

export const MotionPathPresets: Record<string, MotionPathConfig> = {
  linearLeftToRight: {
    type: "linear",
    points: [
      {x: -200, y: 360},
      {x: 640, y: 360},
      {x: 1480, y: 360},
    ],
    durationFrames: 90,
    easing: "easeInOut",
  },

  arcUpward: {
    type: "quadratic",
    points: [
      {x: 100, y: 600},
      {x: 640, y: 50},
      {x: 1180, y: 600},
    ],
    durationFrames: 120,
    easing: "easeInOut",
  },

  arcDownward: {
    type: "quadratic",
    points: [
      {x: 100, y: 100},
      {x: 640, y: 650},
      {x: 1180, y: 100},
    ],
    durationFrames: 120,
    easing: "easeInOut",
  },

  cubicLoop: {
    type: "cubic",
    points: [
      {x: 640, y: 100},
      {x: 1200, y: 100},
      {x: 1200, y: 620},
      {x: 640, y: 620},
    ],
    durationFrames: 150,
    easing: "easeInOut",
  },

  orbit: {
    type: "linear",
    points: [
      {x: 640, y: 100},
      {x: 1020, y: 360},
      {x: 640, y: 620},
      {x: 260, y: 360},
      {x: 640, y: 100},
    ],
    durationFrames: 180,
    easing: "linear",
    repeat: 0,
  },
};
