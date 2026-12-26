export type ShapeType =
  | "rect"
  | "roundedRect"
  | "circle"
  | "ellipse"
  | "line"
  | "polygon"
  | "star"
  | "path";

export type ShapeConfig = {
  id?: string;
  type: ShapeType;

  x?: number;
  y?: number;
  width?: number;
  height?: number;

  radius?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;

  points?: string;
  path?: string;

  sides?: number;
  innerRadius?: number;

  rotation?: number;

  dashArray?: string;
  dashOffset?: number;

  gradient?: {
    from: string;
    to: string;
    angle?: number;
  };

  animateStroke?: boolean;
  animationDuration?: number;
};
