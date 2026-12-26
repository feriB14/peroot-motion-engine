import {
  SVGPathMorphResult,
} from "./SVGPathTypes";

const tokenizePath = (path: string): string[] => {
  return path.match(
    /[a-zA-Z]|[-+]?(?:\d*\.)?\d+(?:e[-+]?\d+)?/gi
  ) ?? [];
};

const isCommand = (token: string): boolean => {
  return /^[a-zA-Z]$/.test(token);
};

export const arePathsCompatible = (
  fromPath: string,
  toPath: string
): boolean => {
  const from = tokenizePath(fromPath);
  const to = tokenizePath(toPath);

  if (from.length !== to.length || from.length === 0) {
    return false;
  }

  for (let i = 0; i < from.length; i++) {
    if (isCommand(from[i]) !== isCommand(to[i])) {
      return false;
    }

    if (isCommand(from[i]) && from[i] !== to[i]) {
      return false;
    }
  }

  return true;
};

export const interpolateSVGPath = (
  fromPath: string,
  toPath: string,
  progress: number
): SVGPathMorphResult => {
  const from = tokenizePath(fromPath);
  const to = tokenizePath(toPath);

  if (!arePathsCompatible(fromPath, toPath)) {
    return {
      path: fromPath,
      compatible: false,
    };
  }

  const t = Math.max(0, Math.min(1, progress));

  const result = from.map((token, index) => {
    if (isCommand(token)) {
      return token;
    }

    const a = Number(token);
    const b = Number(to[index]);

    const value = a + (b - a) * t;

    return Number(value.toFixed(4)).toString();
  });

  return {
    path: result.join(" "),
    compatible: true,
  };
};

export const getPathProgress = (
  frame: number,
  startFrame: number,
  durationFrames: number
): number => {
  const duration = Math.max(1, durationFrames);

  return Math.max(
    0,
    Math.min(1, (frame - startFrame) / duration)
  );
};

export const getSVGPathLength = (
  points: {x: number; y: number}[]
): number => {
  let length = 0;

  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;

    length += Math.sqrt(dx * dx + dy * dy);
  }

  return length;
};
