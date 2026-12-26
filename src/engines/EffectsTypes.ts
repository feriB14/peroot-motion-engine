export type EffectType =
  | "blur"
  | "glow"
  | "shadow"
  | "grayscale"
  | "sepia"
  | "brightness"
  | "contrast"
  | "saturate"
  | "flash"
  | "overlay";

export type EffectConfig = {
  type: EffectType;
  value?: number;
  color?: string;
  intensity?: number;
  durationFrames?: number;
  startFrame?: number;
  blur?: number;
  x?: number;
  y?: number;
  spread?: number;
};

export type EffectsConfig = {
  effects: EffectConfig[];
};
