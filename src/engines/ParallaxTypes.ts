export type DepthLayer =
  | "background"
  | "midground"
  | "foreground";

export type ParallaxObject = {
  id: string;
  depth: number;
  layer?: DepthLayer;

  x?: number;
  y?: number;

  width?: number;
  height?: number;

  parallaxX?: number;
  parallaxY?: number;

  scale?: number;
  opacity?: number;
  rotation?: number;
};

export type ParallaxCamera = {
  x?: number;
  y?: number;
  zoom?: number;
  intensity?: number;
};
