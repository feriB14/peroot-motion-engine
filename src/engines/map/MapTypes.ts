export type MapPoint = {
  id: string;
  name: string;
  x: number;
  y: number;
  description?: string;
  color?: string;
  markerSize?: number;
  startFrame?: number;
};

export type MapRoute = {
  id: string;
  name?: string;
  points: Array<{x: number; y: number}>;
  color?: string;
  strokeWidth?: number;
  startFrame?: number;
  durationFrames?: number;
  animated?: boolean;
};

export type MapRegion = {
  id: string;
  name?: string;
  path: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
  startFrame?: number;
};

export type MapLabel = {
  id: string;
  text: string;
  x: number;
  y: number;
  color?: string;
  fontSize?: number;
  startFrame?: number;
};

export type MapCamera = {
  x?: number;
  y?: number;
  zoom?: number;
  fromX?: number;
  fromY?: number;
  fromZoom?: number;
  durationFrames?: number;
  startFrame?: number;
};

export type MapStyle = {
  background?: string;
  landColor?: string;
  waterColor?: string;
  borderColor?: string;
  gridColor?: string;
  showGrid?: boolean;
  showCompass?: boolean;
};

export type MapConfig = {
  width?: number;
  height?: number;
  viewBoxWidth?: number;
  viewBoxHeight?: number;
  durationFrames?: number;
  title?: string;
  style?: MapStyle;
  camera?: MapCamera;
  points?: MapPoint[];
  routes?: MapRoute[];
  regions?: MapRegion[];
  labels?: MapLabel[];
};
