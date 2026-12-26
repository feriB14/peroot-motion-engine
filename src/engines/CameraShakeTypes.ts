export type CameraShakeType =
  | "impact"
  | "explosion"
  | "earthquake"
  | "handheld"
  | "rumble";

export type CameraShakeConfig = {
  type: CameraShakeType;
  startFrame?: number;
  durationFrames?: number;
  intensity?: number;
  frequency?: number;
  decay?: number;
  rotationIntensity?: number;
  seed?: number;
};

export type CameraShakeState = {
  x: number;
  y: number;
  rotation: number;
};
