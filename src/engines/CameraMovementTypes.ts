export type CameraKeyframe = {
  frame: number;
  x?: number;
  y?: number;
  zoom?: number;
  rotation?: number;
};

export type CameraMovementConfig = {
  keyframes: CameraKeyframe[];
  shakeIntensity?: number;
  shakeDuration?: number;
  shakeStartFrame?: number;
};

export type CameraTransform = {
  x: number;
  y: number;
  zoom: number;
  rotation: number;
};
