import {
  CameraShakeConfig,
  CameraShakeState,
} from "./CameraShakeTypes";

const noise = (value: number, seed: number): number => {
  const result = Math.sin(value * 127.1 + seed * 311.7) * 43758.5453;
  return (result - Math.floor(result)) * 2 - 1;
};

export const calculateCameraShake = (
  frame: number,
  config: CameraShakeConfig,
): CameraShakeState => {
  const start = config.startFrame || 0;
  const duration = config.durationFrames || 1;
  const localFrame = frame - start;

  if (localFrame < 0 || localFrame > duration) {
    return {x: 0, y: 0, rotation: 0};
  }

  const intensity = config.intensity || 0;
  const frequency = config.frequency || 0.5;
  const decay = config.decay ?? 0.95;
  const rotationIntensity = config.rotationIntensity || 0;
  const seed = config.seed || 1;

  const envelope = Math.pow(
    decay,
    localFrame,
  );

  const time = localFrame * frequency;

  const x = noise(time, seed) * intensity * envelope;
  const y = noise(time + 17.3, seed + 1) * intensity * envelope;

  const rotation =
    noise(time + 31.7, seed + 2) *
    rotationIntensity *
    envelope;

  return {x, y, rotation};
};

export const combineCameraShakes = (
  frame: number,
  configs: CameraShakeConfig[],
): CameraShakeState => {
  return configs.reduce(
    (result, config) => {
      const shake = calculateCameraShake(frame, config);

      return {
        x: result.x + shake.x,
        y: result.y + shake.y,
        rotation: result.rotation + shake.rotation,
      };
    },
    {x: 0, y: 0, rotation: 0},
  );
};
