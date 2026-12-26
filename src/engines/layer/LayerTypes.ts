import React from "react";

export type LayerBlendMode =
  | "normal"
  | "multiply"
  | "screen"
  | "overlay"
  | "darken"
  | "lighten"
  | "color-dodge"
  | "color-burn"
  | "hard-light"
  | "soft-light"
  | "difference"
  | "exclusion"
  | "hue"
  | "saturation"
  | "color"
  | "luminosity";

export type LayerConfig = {
  id: string;
  name?: string;
  zIndex?: number;
  visible?: boolean;
  opacity?: number;
  blendMode?: LayerBlendMode;
  x?: number;
  y?: number;
  width?: number | string;
  height?: number | string;
  rotation?: number;
  scale?: number;
  transformOrigin?: string;
  clipPath?: string;
  maskImage?: string;
  filter?: string;
  pointerEvents?: React.CSSProperties["pointerEvents"];
};

export type LayerProps = LayerConfig & {
  children: React.ReactNode;
  style?: React.CSSProperties;
};

export type LayerItem = LayerConfig & {
  children: React.ReactNode;
  style?: React.CSSProperties;
};

export type LayerGroupProps = {
  layers: LayerItem[];
  sortByZIndex?: boolean;
  style?: React.CSSProperties;
  className?: string;
};
