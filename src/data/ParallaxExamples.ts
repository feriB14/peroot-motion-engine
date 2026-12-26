import {ParallaxObject} from "../engines/ParallaxTypes";
import {PARALLAX_PRESETS} from "../engines/ParallaxPresets";

export const landscapeParallax: ParallaxObject[] = [
  {
    id: "sky",
    ...PARALLAX_PRESETS.background,
    depth: PARALLAX_PRESETS.background.depth ?? 0,
    x: 0,
    y: 0,
    width: 1280,
    height: 720,
  },
  {
    id: "mountains",
    ...PARALLAX_PRESETS.midground,
    depth: PARALLAX_PRESETS.midground.depth ?? 1,
    x: 0,
    y: 180,
    width: 1280,
    height: 540,
  },
  {
    id: "trees",
    ...PARALLAX_PRESETS.foreground,
    depth: PARALLAX_PRESETS.foreground.depth ?? 2,
    x: 0,
    y: 350,
    width: 1280,
    height: 370,
  },
];
