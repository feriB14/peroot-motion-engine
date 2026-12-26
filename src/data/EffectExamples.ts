import {EFFECT_PRESETS, FLASH_EFFECT} from "../engines/EffectsPresets";
import {EffectConfig} from "../engines/EffectsTypes";

export const documentaryEffects: EffectConfig[] = [
  ...EFFECT_PRESETS.cinematic.effects,
];

export const titleGlowEffects: EffectConfig[] = [
  {
    type: "glow",
    color: "#00c8ff",
    intensity: 1,
    blur: 20,
  },
];

export const dramaticFlashEffects: EffectConfig[] = [
  {
    ...FLASH_EFFECT,
    startFrame: 30,
  },
];
