import {
  CameraKeyframe,
  CameraTransform,
} from "./CameraMovementTypes";

export const interpolateCameraKeyframes = (
  keyframes: CameraKeyframe[],
  frame: number
): CameraTransform => {
  const sorted = [...keyframes].sort(
    (a, b) => a.frame - b.frame
  );

  const first = sorted[0];

  if (!first) {
    return {
      x: 0,
      y: 0,
      zoom: 1,
      rotation: 0,
    };
  }

  if (frame <= first.frame) {
    return {
      x: first.x ?? 0,
      y: first.y ?? 0,
      zoom: first.zoom ?? 1,
      rotation: first.rotation ?? 0,
    };
  }

  const last = sorted[sorted.length - 1];

  if (frame >= last.frame) {
    return {
      x: last.x ?? 0,
      y: last.y ?? 0,
      zoom: last.zoom ?? 1,
      rotation: last.rotation ?? 0,
    };
  }

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];

    if (frame >= a.frame && frame <= b.frame) {
      const progress =
        (frame - a.frame) /
        Math.max(1, b.frame - a.frame);

      const lerp = (
        start: number,
        end: number
      ) => start + (end - start) * progress;

      return {
        x: lerp(a.x ?? 0, b.x ?? 0),
        y: lerp(a.y ?? 0, b.y ?? 0),
        zoom: lerp(a.zoom ?? 1, b.zoom ?? 1),
        rotation: lerp(
          a.rotation ?? 0,
          b.rotation ?? 0
        ),
      };
    }
  }

  return {
    x: 0,
    y: 0,
    zoom: 1,
    rotation: 0,
  };
};

export const validateCameraKeyframes = (
  keyframes: CameraKeyframe[]
): string[] => {
  const errors: string[] = [];

  for (let i = 0; i < keyframes.length; i++) {
    if (keyframes[i].frame < 0) {
      errors.push(
        `Negative camera frame at index ${i}`
      );
    }

    if (
      i > 0 &&
      keyframes[i].frame <= keyframes[i - 1].frame
    ) {
      errors.push(
        "Camera keyframes must have increasing frame values"
      );
    }

    const currentZoom = keyframes[i]?.zoom;
    if (currentZoom !== undefined && currentZoom <= 0) {
      errors.push(
        `Invalid camera zoom at index ${i}`
      );
    }
  }

  return errors;
};
