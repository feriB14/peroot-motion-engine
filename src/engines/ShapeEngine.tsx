import React from "react";
import {
  interpolate,
  useCurrentFrame,
} from "remotion";

import {ShapeConfig} from "./ShapeTypes";
import {
  createPolygonPoints,
  createStarPoints,
  createGradientId,
} from "./ShapeUtils";

type Props = {
  config: ShapeConfig;
};

export const ShapeEngine: React.FC<Props> = ({config}) => {
  const frame = useCurrentFrame();

  const {
    id = "default-shape",
    type,
    x = 0,
    y = 0,
    width = 100,
    height = 100,
    radius = 10,
    fill = "none",
    stroke = "none",
    strokeWidth = 0,
    opacity = 1,
    rotation = 0,
    points,
    path,
    sides = 5,
    innerRadius = 0.45,
    dashArray,
    dashOffset = 0,
    gradient,
    animateStroke = false,
    animationDuration = 30,
  } = config;

  const gradientId = createGradientId(id);

  const perimeter = 2 * (width + height);

  const strokeProgress = animateStroke
    ? interpolate(
        frame,
        [0, Math.max(1, animationDuration)],
        [perimeter, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )
    : dashOffset;

  const commonProps = {
    fill: gradient ? `url(#${gradientId})` : fill,
    stroke,
    strokeWidth,
    opacity,
    strokeDasharray: dashArray || undefined,
    strokeDashoffset: animateStroke ? strokeProgress : dashOffset,
  };

  return (
    <svg
      x={x}
      y={y}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{overflow: "visible"}}
    >
      <defs>
        {gradient && (
          <linearGradient
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
            gradientTransform={`rotate(${gradient.angle || 0} 0.5 0.5)`}
          >
            <stop offset="0%" stopColor={gradient.from} />
            <stop offset="100%" stopColor={gradient.to} />
          </linearGradient>
        )}
      </defs>

      <g transform={`rotate(${rotation} ${width / 2} ${height / 2})`}>
        {type === "rect" && (
          <rect
            width={width}
            height={height}
            {...commonProps}
          />
        )}

        {type === "roundedRect" && (
          <rect
            width={width}
            height={height}
            rx={radius}
            ry={radius}
            {...commonProps}
          />
        )}

        {type === "circle" && (
          <circle
            cx={width / 2}
            cy={height / 2}
            r={Math.min(width, height) / 2}
            {...commonProps}
          />
        )}

        {type === "ellipse" && (
          <ellipse
            cx={width / 2}
            cy={height / 2}
            rx={width / 2}
            ry={height / 2}
            {...commonProps}
          />
        )}

        {type === "line" && (
          <line
            x1={0}
            y1={height / 2}
            x2={width}
            y2={height / 2}
            {...commonProps}
          />
        )}

        {type === "polygon" && (
          <polygon
            points={
              points ||
              createPolygonPoints(
                sides,
                width / 2,
                height / 2,
              )
            }
            {...commonProps}
          />
        )}

        {type === "star" && (
          <polygon
            points={createStarPoints(
              sides,
              width / 2,
              height / 2,
              innerRadius,
            )}
            {...commonProps}
          />
        )}

        {type === "path" && path && (
          <path
            d={path}
            {...commonProps}
          />
        )}
      </g>
    </svg>
  );
};
