import {ShapeConfig} from "../engines/ShapeTypes";
import {SHAPE_PRESETS} from "../engines/ShapePresets";

export const documentaryShapes: ShapeConfig[] = [
  {
    ...SHAPE_PRESETS.bluePanel,
    id: "panel-1",
    x: 100,
    y: 100,
  },

  {
    ...SHAPE_PRESETS.neonCircle,
    id: "circle-1",
    x: 500,
    y: 150,
  },

  {
    ...SHAPE_PRESETS.goldStar,
    id: "star-1",
    x: 800,
    y: 150,
  },

  {
    ...SHAPE_PRESETS.documentaryDivider,
    id: "divider-1",
    x: 100,
    y: 400,
    animateStroke: true,
    animationDuration: 45,
  },
];
