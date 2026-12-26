import type { CameraConfig } from "../VideoTypes";

export type ResolvedCameraConfig = {
  startFrame: number;
  durationFrames: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  fromZoom: number;
  toZoom: number;
  fromRotation: number;
  toRotation: number;
  shakeIntensity: number;
  shakeSpeed: number;
};

export function resolveCameraConfig(
  camera: CameraConfig | undefined,
  sceneDuration: number
): ResolvedCameraConfig {
  const config = camera ?? {};

  return {
    startFrame: Math.max(0, config.startFrame ?? 0),
    durationFrames: Math.max(
      1,
      Math.min(
        sceneDuration,
        config.durationFrames ?? sceneDuration
      )
    ),
    fromX: config.fromX ?? 0,
    fromY: config.fromY ?? 0,
    toX: config.toX ?? config.fromX ?? 0,
    toY: config.toY ?? config.fromY ?? 0,
    fromZoom: config.fromZoom ?? 1,
    toZoom: config.toZoom ?? config.fromZoom ?? 1,
    fromRotation: config.fromRotation ?? 0,
    toRotation: config.toRotation ?? config.fromRotation ?? 0,
    shakeIntensity: Math.max(0, config.shakeIntensity ?? 0),
    shakeSpeed: Math.max(0, config.shakeSpeed ?? 1),
  };
}
