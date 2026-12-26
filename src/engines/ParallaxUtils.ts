import {
  ParallaxObject,
  ParallaxCamera,
} from "./ParallaxTypes";

export const calculateParallaxPosition = (
  object: ParallaxObject,
  camera: ParallaxCamera,
) => {
  const intensity = camera.intensity ?? 1;

  const factorX = object.parallaxX ?? object.depth;
  const factorY = object.parallaxY ?? object.depth;

  return {
    x: (object.x || 0) - (camera.x || 0) * factorX * intensity,
    y: (object.y || 0) - (camera.y || 0) * factorY * intensity,
  };
};

export const sortParallaxObjects = (
  objects: ParallaxObject[],
): ParallaxObject[] => {
  return [...objects].sort((a, b) => a.depth - b.depth);
};

export const getLayerDepth = (
  layer: ParallaxObject["layer"],
): number => {
  switch (layer) {
    case "background":
      return 0.2;
    case "midground":
      return 0.5;
    case "foreground":
      return 1;
    default:
      return 0.5;
  }
};
