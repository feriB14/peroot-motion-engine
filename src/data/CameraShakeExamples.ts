import {CAMERA_SHAKE_PRESETS} from "../engines/CameraShakePresets";

export const explosionShake = [
  {
    ...CAMERA_SHAKE_PRESETS.explosion,
    startFrame: 90,
    seed: 10,
  },
];

export const earthquakeShake = [
  {
    ...CAMERA_SHAKE_PRESETS.earthquake,
    startFrame: 30,
    seed: 20,
  },
];

export const handheldCamera = [
  {
    ...CAMERA_SHAKE_PRESETS.handheld,
    startFrame: 0,
    seed: 30,
  },
];
