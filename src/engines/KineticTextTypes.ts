export type KineticAnimation =
  | "none"
  | "fade"
  | "slideUp"
  | "slideDown"
  | "slideLeft"
  | "slideRight"
  | "scale"
  | "blur"
  | "reveal";

export type KineticTextConfig = {
  text: string;

  x?: number;
  y?: number;
  width?: number;

  fontSize?: number;
  fontFamily?: string;
  fontWeight?: number | string;

  color?: string;
  align?: "left" | "center" | "right";

  letterSpacing?: number;
  lineHeight?: number;

  animation?: KineticAnimation;
  animationDuration?: number;
  stagger?: number;

  split?: "character" | "word" | "none";

  outline?: string;
  outlineWidth?: number;
  shadow?: string;

  revealDirection?: "left" | "right" | "up" | "down";
};
