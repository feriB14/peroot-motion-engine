import {interpolate} from "remotion";
import {MapCamera, MapRoute} from "./MapTypes";

export const getMapProgress = (
  frame: number,
  startFrame = 0,
  durationFrames = 60,
) => {
  return interpolate(
    frame,
    [startFrame, startFrame + Math.max(1, durationFrames)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
};

export const getMapCameraTransform = (
  camera: MapCamera | undefined,
  frame: number,
) => {
  if (!camera) {
    return {x: 0, y: 0, zoom: 1};
  }

  const progress = getMapProgress(
    frame,
    camera.startFrame ?? 0,
    camera.durationFrames ?? 60,
  );

  const fromX = camera.fromX ?? 0;
  const fromY = camera.fromY ?? 0;
  const fromZoom = camera.fromZoom ?? 1;

  const toX = camera.x ?? fromX;
  const toY = camera.y ?? fromY;
  const toZoom = camera.zoom ?? fromZoom;

  return {
    x: fromX + (toX - fromX) * progress,
    y: fromY + (toY - fromY) * progress,
    zoom: fromZoom + (toZoom - fromZoom) * progress,
  };
};

export const getVisibleRoutePoints = (
  route: MapRoute,
  frame: number,
) => {
  if (!route.animated) return route.points;

  const progress = getMapProgress(
    frame,
    route.startFrame ?? 0,
    route.durationFrames ?? 60,
  );

  if (route.points.length < 2) return route.points;

  const segmentCount = route.points.length - 1;
  const scaledProgress = progress * segmentCount;
  const completedSegments = Math.floor(scaledProgress);
  const partialProgress = scaledProgress - completedSegments;

  const result = route.points.slice(
    0,
    Math.min(route.points.length, completedSegments + 1),
  );

  if (completedSegments < segmentCount && partialProgress > 0) {
    const start = route.points[completedSegments];
    const end = route.points[completedSegments + 1];

    result.push({
      x: start.x + (end.x - start.x) * partialProgress,
      y: start.y + (end.y - start.y) * partialProgress,
    });
  }

  return result;
};

export const createRoutePath = (
  points: Array<{x: number; y: number}>,
) => {
  if (points.length === 0) return "";

  return points
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`,
    )
    .join(" ");
};

export const getRouteLength = (
  points: Array<{x: number; y: number}>,
) => {
  let length = 0;

  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    length += Math.sqrt(dx * dx + dy * dy);
  }

  return length;
};
