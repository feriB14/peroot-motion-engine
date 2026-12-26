
export type TextAnimation =
  | "none"
  | "fade"
  | "slide"
  | "zoom"
  | "typewriter";

export type TextAlign =
  | "left"
  | "center"
  | "right";

export type TextConfig = {
  text: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: number | string;
  color?: string;
  textAlign?: TextAlign;
  lineHeight?: number;
  letterSpacing?: number;
  maxWidth?: number;
  x?: number;
  y?: number;
  animation?: TextAnimation;
  animationDuration?: number;
  animationStart?: number;
};

export type TextEngineProps = TextConfig & {
  className?: string;
};
