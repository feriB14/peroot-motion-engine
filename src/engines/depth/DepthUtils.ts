import {interpolate} from "remotion";
import {
  DepthAnimation,
  DepthTransform,
} from "./DepthTypes";

export const interpolateDepthValue = (
  frame: number,
  startFrame: number,
  durationFrames: number,
  from: number,
  to: number,
) => {
  return interpolate(
    frame,
    [
      startFrame,
      startFrame + Math.max(1, durationFrames),
    ],
    [from, to],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
};

export const getDepthTransform = (
  frame: number,
  animation?: DepthAnimation,
  transform?: DepthTransform,
): DepthTransform => {
  const from = animation?.from ?? transform ?? {};
  const to = animation?.to ?? transform ?? {};

  const start = animation?.startFrame ?? 0;
  const duration = animation?.durationFrames ?? 60;

  const progress = interpolate(
    frame,
    [start, start + Math.max(1, duration)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const interpolateProperty = (
    key: keyof DepthTransform,
    fallback: number,
  ) => {
    const a = from[key] ?? fallback;
    const b = to[key] ?? a;
    return a + (b - a) * progress;
  };

  return {
    x: interpolateProperty("x", 0),
    y: interpolateProperty("y", 0),
    z: interpolateProperty("z", 0),
    rotateX: interpolateProperty("rotateX", 0),
    rotateY: interpolateProperty("rotateY", 0),
    rotateZ: interpolateProperty("rotateZ", 0),
    scale: interpolateProperty("scale", 1),
    opacity: interpolateProperty("opacity", 1),
  };
};

export const createDepthTransformString = (
  transform: DepthTransform,
) => {
  return [
    `translate3d(${transform.x ?? 0}px, ${transform.y ?? 0}px, ${transform.z ?? 0}px)`,
    `rotateX(${transform.rotateX ?? 0}deg)`,
    `rotateY(${transform.rotateY ?? 0}deg)`,
    `rotateZ(${transform.rotateZ ?? 0}deg)`,
    `scale(${transform.scale ?? 1})`,
  ].join(" ");
};

export const sortDepthObjects = <T extends {depth?: number}>(
  objects: T[],
) => {
  return [...objects].sort(
    (a, b) => (a.depth ?? 0) - (b.depth ?? 0),
  );
};
