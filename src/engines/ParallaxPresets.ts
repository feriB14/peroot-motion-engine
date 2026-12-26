import {ParallaxObject} from "./ParallaxTypes";

export const PARALLAX_PRESETS: Record<string, Partial<ParallaxObject>> = {
  background: {
    depth: 0.2,
    layer: "background",
    parallaxX: 0.2,
    parallaxY: 0.2,
    scale: 1.1,
  },

  midground: {
    depth: 0.5,
    layer: "midground",
    parallaxX: 0.5,
    parallaxY: 0.5,
    scale: 1,
  },

  foreground: {
    depth: 1,
    layer: "foreground",
    parallaxX: 1,
    parallaxY: 1,
    scale: 0.95,
  },
};

export const PARALLAX_SCENES = {
  landscape: {
    camera: {x: 100, y: 0, zoom: 1.05},
    objects: [
      {...PARALLAX_PRESETS.background, id: "mountains", depth: 0.15},
      {...PARALLAX_PRESETS.midground, id: "forest", depth: 0.5},
      {...PARALLAX_PRESETS.foreground, id: "grass", depth: 1},
    ],
  },

  cinematic: {
    camera: {x: 0, y: 30, zoom: 1.15},
    objects: [
      {...PARALLAX_PRESETS.background, id: "sky", depth: 0.1},
      {...PARALLAX_PRESETS.midground, id: "buildings", depth: 0.5},
      {...PARALLAX_PRESETS.foreground, id: "character", depth: 1},
    ],
  },
};
