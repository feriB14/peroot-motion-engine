import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {MapConfig} from "./MapTypes";
import {MAP_PRESETS} from "./MapPresets";
import {
  createRoutePath,
  getMapCameraTransform,
  getVisibleRoutePoints,
} from "./MapUtils";

type Props = {
  config: MapConfig;
};

const MapEngine: React.FC<Props> = ({config}) => {
  const frame = useCurrentFrame();

  const width = config.width ?? 1280;
  const height = config.height ?? 720;
  const viewWidth = config.viewBoxWidth ?? 1000;
  const viewHeight = config.viewBoxHeight ?? 600;

  const style = {
    ...MAP_PRESETS.documentary,
    ...config.style,
  };

  const camera = getMapCameraTransform(config.camera, frame);

  const cameraZoom = Math.max(0.1, camera.zoom);
  const cameraTransform =
    `translate(${viewWidth / 2}, ${viewHeight / 2}) ` +
    `scale(${cameraZoom}) ` +
    `translate(${-viewWidth / 2 - camera.x}, ${-viewHeight / 2 - camera.y})`;

  return (
    <AbsoluteFill
      style={{
        width,
        height,
        backgroundColor: style.background,
        overflow: "hidden",
      }}
    >
      {config.title && (
        <div
          style={{
            position: "absolute",
            top: 24,
            left: 36,
            zIndex: 5,
            color: "#FFFFFF",
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          {config.title}
        </div>
      )}

      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <rect
          width={viewWidth}
          height={viewHeight}
          fill={style.waterColor}
        />

        <g transform={cameraTransform}>
          {style.showGrid && (
            <g opacity={0.22}>
              {Array.from({length: 21}, (_, index) => (
                <g key={index}>
                  <line
                    x1={index * (viewWidth / 20)}
                    y1={0}
                    x2={index * (viewWidth / 20)}
                    y2={viewHeight}
                    stroke={style.gridColor}
                    strokeWidth={1}
                  />
                  <line
                    x1={0}
                    y1={index * (viewHeight / 20)}
                    x2={viewWidth}
                    y2={index * (viewHeight / 20)}
                    stroke={style.gridColor}
                    strokeWidth={1}
                  />
                </g>
              ))}
            </g>
          )}

          {config.regions?.map((region) => {
            const visible = frame >= (region.startFrame ?? 0);
            if (!visible) return null;

            return (
              <path
                key={region.id}
                d={region.path}
                fill={region.fill ?? style.landColor}
                stroke={region.stroke ?? style.borderColor}
                strokeWidth={region.strokeWidth ?? 2}
                opacity={region.opacity ?? 1}
              />
            );
          })}

          {config.routes?.map((route) => {
            const visible = frame >= (route.startFrame ?? 0);
            if (!visible) return null;

            const points = getVisibleRoutePoints(route, frame);
            const path = createRoutePath(points);

            if (!path) return null;

            return (
              <g key={route.id}>
                <path
                  d={path}
                  fill="none"
                  stroke={route.color ?? "#FFD166"}
                  strokeWidth={route.strokeWidth ?? 5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            );
          })}

          {config.points?.map((point) => {
            const visible = frame >= (point.startFrame ?? 0);
            if (!visible) return null;

            const markerColor = point.color ?? "#FF7043";
            const radius = point.markerSize ?? 8;

            return (
              <g key={point.id}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={radius * 2}
                  fill={markerColor}
                  opacity={0.18}
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={radius}
                  fill={markerColor}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
                <text
                  x={point.x + radius + 9}
                  y={point.y - radius - 5}
                  fill="#FFFFFF"
                  fontSize={17}
                  fontWeight={700}
                  stroke="#10202B"
                  strokeWidth={3}
                  paintOrder="stroke"
                >
                  {point.name}
                </text>
                {point.description && (
                  <text
                    x={point.x + radius + 9}
                    y={point.y + 16}
                    fill="#DCE6ED"
                    fontSize={12}
                  >
                    {point.description}
                  </text>
                )}
              </g>
            );
          })}

          {config.labels?.map((label) => {
            const visible = frame >= (label.startFrame ?? 0);
            if (!visible) return null;

            return (
              <text
                key={label.id}
                x={label.x}
                y={label.y}
                fill={label.color ?? "#FFFFFF"}
                fontSize={label.fontSize ?? 18}
                fontWeight={600}
              >
                {label.text}
              </text>
            );
          })}
        </g>

        {style.showCompass && (
          <g transform={`translate(${viewWidth - 55}, 65)`}>
            <path
              d="M 0 -25 L 10 10 L 0 3 L -10 10 Z"
              fill="#FFFFFF"
            />
            <text
              x={0}
              y={30}
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize={13}
            >
              N
            </text>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

export default MapEngine;
