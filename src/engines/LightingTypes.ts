export type LightType =
  | "ambient"
  | "point"
  | "spotlight"
  | "beam"
  | "radial";

export type LightConfig = {
  id: string;
  type: LightType;

  x?: number;
  y?: number;

  width?: number;
  height?: number;

  color?: string;
  intensity?: number;
  opacity?: number;

  angle?: number;
  blur?: number;

  startFrame?: number;
  durationFrames?: number;

  pulse?: boolean;
  pulseSpeed?: number;
};
