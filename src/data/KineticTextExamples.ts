import {KineticTextConfig} from "../engines/KineticTextTypes";
import {KINETIC_TEXT_PRESETS} from "../engines/KineticTextPresets";

export const documentaryHeading: KineticTextConfig = {
  ...KINETIC_TEXT_PRESETS.documentaryTitle,
  text: "LEGENDA GUNUNG KELUD",
  x: 100,
  y: 250,
  width: 1080,
  align: "center",
};

export const characterHeading: KineticTextConfig = {
  ...KINETIC_TEXT_PRESETS.characterReveal,
  text: "SEJARAH NUSANTARA",
  x: 100,
  y: 300,
  width: 1080,
  align: "center",
};

export const futuristicHeading: KineticTextConfig = {
  ...KINETIC_TEXT_PRESETS.futuristicTitle,
  text: "PERoot MOTION",
  x: 100,
  y: 250,
  width: 1080,
  align: "center",
};

export const documentaryCaption: KineticTextConfig = {
  ...KINETIC_TEXT_PRESETS.cinematicCaption,
  text: "Sebuah kisah dari masa lampau.",
  x: 100,
  y: 600,
  width: 1080,
  align: "center",
};
