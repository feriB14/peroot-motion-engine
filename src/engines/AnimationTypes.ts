export type AnimationType =
  | "none"
  | "fadeIn"
  | "fadeOut"
  | "slideLeft"
  | "slideRight"
  | "slideUp"
  | "slideDown"
  | "zoomIn"
  | "zoomOut"
  | "bounce"
  | "float"
  | "shake"
  | "pulse"
  | "rotate";

export type AnimationConfig = {
  type: AnimationType;
  durationFrames?: number;
  startFrame?: number;
  delayFrames?: number;
  intensity?: number;
  repeat?: boolean;
};

export type AnimationState = {
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
};
