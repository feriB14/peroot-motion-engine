import {LIGHTING_PRESETS} from "../engines/LightingPresets";

export const documentaryLighting = [
  LIGHTING_PRESETS.ambientBlue,
  {
    ...LIGHTING_PRESETS.cinematicSpotlight,
    id: "documentary-spotlight",
  },
];

export const futuristicLighting = [
  LIGHTING_PRESETS.ambientBlue,
  LIGHTING_PRESETS.neonPoint,
];

export const historicalLighting = [
  {
    ...LIGHTING_PRESETS.goldenBeam,
    id: "historical-golden-beam",
  },
  {
    ...LIGHTING_PRESETS.mysteryRadial,
    id: "historical-radial",
  },
];
