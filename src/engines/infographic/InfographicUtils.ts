import {interpolate} from "remotion";
import {InfographicDatum} from "./InfographicTypes";

export const getInfographicProgress = (
  frame: number,
  duration: number,
) => {
  return interpolate(
    frame,
    [0, Math.max(1, duration)],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
};

export const getAnimatedValue = (
  frame: number,
  start: number,
  end: number,
  duration: number,
) => {
  const progress = getInfographicProgress(frame, duration);
  return start + (end - start) * progress;
};

export const getMaximumValue = (
  data: InfographicDatum[],
) => {
  return Math.max(1, ...data.map((item) => item.value));
};

export const createPiePath = (
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
  innerRadius = 0,
) => {
  const polar = (angle: number, r: number) => {
    const radians = (angle - 90) * Math.PI / 180;
    return {
      x: cx + r * Math.cos(radians),
      y: cy + r * Math.sin(radians),
    };
  };

  const startOuter = polar(startAngle, radius);
  const endOuter = polar(endAngle, radius);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  if (innerRadius <= 0) {
    return [
      `M ${cx} ${cy}`,
      `L ${startOuter.x} ${startOuter.y}`,
      `A ${radius} ${radius} 0 ${largeArc} 1 ${endOuter.x} ${endOuter.y}`,
      "Z",
    ].join(" ");
  }

  const startInner = polar(endAngle, innerRadius);
  const endInner = polar(startAngle, innerRadius);

  return [
    `M ${startOuter.x} ${startOuter.y}`,
    `A ${radius} ${radius} 0 ${largeArc} 1 ${endOuter.x} ${endOuter.y}`,
    `L ${startInner.x} ${startInner.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${endInner.x} ${endInner.y}`,
    "Z",
  ].join(" ");
};

export const formatInfographicValue = (
  value: number,
  prefix = "",
  suffix = "",
) => {
  return `${prefix}${Math.round(value).toLocaleString("id-ID")}${suffix}`;
};

export const getLinePoints = (
  data: InfographicDatum[],
  width: number,
  height: number,
  progress = 1,
) => {
  if (data.length === 0) return [];

  const max = getMaximumValue(data);
  const min = Math.min(0, ...data.map((item) => item.value));
  const range = Math.max(1, max - min);

  return data.map((item, index) => ({
    x: data.length === 1
      ? width / 2
      : (index / (data.length - 1)) * width,
    y: height - ((item.value - min) / range) * height,
    visible: index / Math.max(1, data.length - 1) <= progress,
  }));
};
