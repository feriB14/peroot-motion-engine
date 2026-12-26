export const createPolygonPoints = (
  sides: number,
  radiusX: number,
  radiusY: number,
): string => {
  const safeSides = Math.max(3, Math.floor(sides));
  const points: string[] = [];

  for (let i = 0; i < safeSides; i++) {
    const angle = (Math.PI * 2 * i) / safeSides - Math.PI / 2;

    const x = radiusX + Math.cos(angle) * radiusX;
    const y = radiusY + Math.sin(angle) * radiusY;

    points.push(`${x},${y}`);
  }

  return points.join(" ");
};

export const createStarPoints = (
  sides: number,
  radiusX: number,
  radiusY: number,
  innerRadius: number,
): string => {
  const safeSides = Math.max(3, Math.floor(sides));
  const points: string[] = [];

  for (let i = 0; i < safeSides * 2; i++) {
    const angle = (Math.PI * i) / safeSides - Math.PI / 2;
    const radius = i % 2 === 0 ? 1 : innerRadius;

    const x = radiusX + Math.cos(angle) * radiusX * radius;
    const y = radiusY + Math.sin(angle) * radiusY * radius;

    points.push(`${x},${y}`);
  }

  return points.join(" ");
};

export const createGradientId = (id: string): string => {
  return `shape-gradient-${id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
};
