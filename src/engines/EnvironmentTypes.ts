export type EnvironmentConfig = {
  backgroundColor?: string;
  gradientFrom?: string;
  gradientTo?: string;
  gradientAngle?: number;

  backgroundImage?: string;
  imageOpacity?: number;

  grid?: boolean;
  gridColor?: string;
  gridOpacity?: number;
  gridSize?: number;

  particles?: boolean;
  particleCount?: number;
  particleColor?: string;
  particleSpeed?: number;
  particleOpacity?: number;

  vignette?: boolean;
  vignetteOpacity?: number;

  glow?: boolean;
  glowColor?: string;
  glowOpacity?: number;
};
