import { CameraState } from "./CameraEngine";

export const DEFAULT_CAMERA: Required<CameraState> = {
  x: 0,
  y: 0,
  zoom: 1,
  rotation: 0,
};

export const mergeCameraState = (
  base: CameraState,
  override: CameraState
): Required<CameraState> => {
  return {
    x: override.x ?? base.x ?? 0,
    y: override.y ?? base.y ?? 0,
    zoom: override.zoom ?? base.zoom ?? 1,
    rotation: override.rotation ?? base.rotation ?? 0,
  };
};

export const cameraFollow = (
  targetX: number,
  targetY: number,
  viewportWidth = 1280,
  viewportHeight = 720,
  zoom = 1
): CameraState => {
  return {
    x: targetX - viewportWidth / (2 * zoom),
    y: targetY - viewportHeight / (2 * zoom),
    zoom,
  };
};

export const cameraFocus = (
  targetX: number,
  targetY: number,
  zoom = 1
): CameraState => {
  return {
    x: targetX,
    y: targetY,
    zoom,
  };
};
