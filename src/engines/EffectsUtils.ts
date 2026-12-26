import {EffectConfig} from "./EffectsTypes";

export const createEffect = (
  type: EffectConfig["type"],
  options: Partial<EffectConfig> = {},
): EffectConfig => ({
  type,
  ...options,
});

export const getEffectEndFrame = (effect: EffectConfig): number => {
  return (effect.startFrame || 0) + (effect.durationFrames || 0);
};

export const getActiveEffects = (
  effects: EffectConfig[],
  frame: number,
): EffectConfig[] => {
  return effects.filter((effect) => {
    if (effect.durationFrames === undefined) {
      return true;
    }

    const start = effect.startFrame || 0;
    const end = start + effect.durationFrames;

    return frame >= start && frame < end;
  });
};

export const buildFilterString = (effects: EffectConfig[]): string => {
  return effects
    .map((effect) => {
      switch (effect.type) {
        case "blur":
          return `blur(${effect.value || 0}px)`;
        case "grayscale":
          return `grayscale(${effect.value ?? 1})`;
        case "sepia":
          return `sepia(${effect.value ?? 1})`;
        case "brightness":
          return `brightness(${effect.value ?? 1})`;
        case "contrast":
          return `contrast(${effect.value ?? 1})`;
        case "saturate":
          return `saturate(${effect.value ?? 1})`;
        default:
          return "";
      }
    })
    .filter(Boolean)
    .join(" ");
};
