import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {
  InfographicConfig,
  InfographicDatum,
} from "./InfographicTypes";
import {
  createPiePath,
  formatInfographicValue,
  getAnimatedValue,
  getInfographicProgress,
  getLinePoints,
  getMaximumValue,
} from "./InfographicUtils";

type Props = {
  config: InfographicConfig;
};

const DEFAULT_COLORS = [
  "#29B6F6",
  "#FF7043",
  "#FFD166",
  "#66BB6A",
  "#AB7CFF",
  "#EC407A",
];

const InfographicEngine: React.FC<Props> = ({config}) => {
  const frame = useCurrentFrame();

  const width = config.width ?? 900;
  const height = config.height ?? 500;
  const duration = config.durationFrames ?? 60;
  const progress = getInfographicProgress(frame, duration);

  const data = config.data ?? [];
  const color = config.color ?? "#29B6F6";
  const textColor = config.textColor ?? "#FFFFFF";
  const secondaryColor = config.secondaryColor ?? "#263746";
  const backgroundColor = config.backgroundColor ?? "transparent";

  const colors = (item: InfographicDatum, index: number) =>
    item.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length];

  const title = config.title ? (
    <div
      style={{
        position: "absolute",
        top: 12,
        left: 20,
        right: 20,
        color: textColor,
        fontSize: 28,
        fontWeight: 700,
        textAlign: "center",
      }}
    >
      {config.title}
    </div>
  ) : null;

  const renderBar = (comparison = false) => {
    const max = getMaximumValue(data);
    const chartTop = 70;
    const chartBottom = height - 65;
    const chartHeight = chartBottom - chartTop;

    const itemWidth = width / Math.max(1, data.length);
    const barWidth = Math.max(
      8,
      itemWidth - (config.gap ?? 24),
    );

    return (
      <svg width={width} height={height}>
        {data.map((item, index) => {
          const value = Math.max(0, item.value);
          const barHeight = (value / max) * chartHeight * progress;
          const x = index * itemWidth + (itemWidth - barWidth) / 2;
          const y = chartBottom - barHeight;

          return (
            <g key={`${item.label}-${index}`}>
              <rect
                x={x}
                y={chartTop}
                width={barWidth}
                height={chartHeight}
                rx={6}
                fill={secondaryColor}
                opacity={0.35}
              />
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                rx={6}
                fill={comparison ? colors(item, index) : colors(item, index)}
              />
              {config.showValues !== false && (
                <text
                  x={x + barWidth / 2}
                  y={Math.max(24, y - 12)}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize={18}
                  fontWeight={700}
                >
                  {formatInfographicValue(value * progress)}
                </text>
              )}
              {config.showLabels !== false && (
                <text
                  x={x + barWidth / 2}
                  y={height - 28}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize={15}
                >
                  {item.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  };

  const renderLine = () => {
    const points = getLinePoints(
      data,
      width - 100,
      height - 150,
      progress,
    );

    const visiblePoints = points.filter((point) => point.visible);
    const offsetX = 50;
    const offsetY = 85;

    return (
      <svg width={width} height={height}>
        <line
          x1={offsetX}
          y1={height - 55}
          x2={width - 30}
          y2={height - 55}
          stroke={secondaryColor}
          strokeWidth={2}
        />

        {visiblePoints.length > 1 && (
          <polyline
            points={visiblePoints
              .map((point) => `${point.x + offsetX},${point.y + offsetY}`)
              .join(" ")}
            fill="none"
            stroke={color}
            strokeWidth={config.strokeWidth ?? 4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {visiblePoints.map((point, index) => (
          <circle
            key={index}
            cx={point.x + offsetX}
            cy={point.y + offsetY}
            r={6}
            fill={color}
          />
        ))}

        {data.map((item, index) => {
          const point = points[index];
          if (!point || !point.visible) return null;

          return (
            <g key={`${item.label}-${index}`}>
              {config.showValues !== false && (
                <text
                  x={point.x + offsetX}
                  y={point.y + offsetY - 16}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize={16}
                >
                  {formatInfographicValue(item.value)}
                </text>
              )}
              {config.showLabels !== false && (
                <text
                  x={point.x + offsetX}
                  y={height - 25}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize={14}
                >
                  {item.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  };

  const renderPie = (donut = false) => {
    const total = data.reduce(
      (sum, item) => sum + Math.max(0, item.value),
      0,
    );

    if (total <= 0) return null;

    const cx = width / 2;
    const cy = height / 2 + 20;
    const radius = Math.min(width, height) * 0.34;
    const innerRadius = donut ? radius * 0.58 : 0;

    let currentAngle = 0;

    return (
      <svg width={width} height={height}>
        {data.map((item, index) => {
          const portion = Math.max(0, item.value) / total;
          const start = currentAngle;
          const end = start + portion * 360 * progress;
          currentAngle += portion * 360;

          if (end <= start) return null;

          return (
            <g key={`${item.label}-${index}`}>
              <path
                d={createPiePath(
                  cx,
                  cy,
                  radius,
                  start,
                  end,
                  innerRadius,
                )}
                fill={colors(item, index)}
                stroke={backgroundColor}
                strokeWidth={2}
              />
            </g>
          );
        })}

        {donut && (
          <text
            x={cx}
            y={cy + 8}
            textAnchor="middle"
            fill={textColor}
            fontSize={28}
            fontWeight={700}
          >
            {Math.round(progress * 100)}%
          </text>
        )}
      </svg>
    );
  };

  const renderCounter = () => {
    const value = getAnimatedValue(
      frame,
      config.startValue ?? 0,
      config.value ?? 100,
      duration,
    );

    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color,
          fontSize: Math.min(height * 0.38, 100),
          fontWeight: 800,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {formatInfographicValue(
          value,
          config.prefix,
          config.suffix,
        )}
      </div>
    );
  };

  const renderProgress = () => {
    const max = config.maxValue ?? 100;
    const value = Math.max(0, config.value ?? 0);
    const animated = Math.min(max, value * progress);
    const percentage = max > 0 ? (animated / max) * 100 : 0;

    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 35px",
          boxSizing: "border-box",
          color: textColor,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 14,
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          <span>{config.title ?? "Progress"}</span>
          <span>{Math.round(percentage)}%</span>
        </div>

        <div
          style={{
            width: "100%",
            height: 24,
            background: secondaryColor,
            borderRadius: 30,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${percentage}%`,
              height: "100%",
              background: color,
              borderRadius: 30,
            }}
          />
        </div>
      </div>
    );
  };

  const renderTimeline = () => {
    const centerY = height / 2 + 25;
    const left = 60;
    const right = width - 60;
    const lineWidth = right - left;

    return (
      <svg width={width} height={height}>
        <line
          x1={left}
          y1={centerY}
          x2={left + lineWidth * progress}
          y2={centerY}
          stroke={color}
          strokeWidth={5}
          strokeLinecap="round"
        />

        {data.map((item, index) => {
          const position = data.length === 1
            ? 0.5
            : index / (data.length - 1);

          if (position > progress) return null;

          const x = left + lineWidth * position;
          const above = index % 2 === 0;

          return (
            <g key={`${item.label}-${index}`}>
              <circle
                cx={x}
                cy={centerY}
                r={9}
                fill={colors(item, index)}
              />
              <line
                x1={x}
                y1={centerY}
                x2={x}
                y2={centerY + (above ? -55 : 55)}
                stroke={colors(item, index)}
                strokeWidth={2}
              />
              <text
                x={x}
                y={centerY + (above ? -70 : 80)}
                textAnchor="middle"
                fill={textColor}
                fontSize={16}
                fontWeight={700}
              >
                {item.year ?? item.label}
              </text>
              {item.description && (
                <text
                  x={x}
                  y={centerY + (above ? -45 : 105)}
                  textAnchor="middle"
                  fill={textColor}
                  fontSize={12}
                >
                  {item.description}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  };

  const renderComparison = () => {
    const max = getMaximumValue(data);
    const rowHeight = Math.min(75, (height - 100) / Math.max(1, data.length));

    return (
      <svg width={width} height={height}>
        {data.map((item, index) => {
          const y = 65 + index * rowHeight;
          const barWidth = (Math.max(0, item.value) / max) * (width - 250) * progress;

          return (
            <g key={`${item.label}-${index}`}>
              <text
                x={20}
                y={y + 23}
                fill={textColor}
                fontSize={16}
              >
                {item.label}
              </text>
              <rect
                x={150}
                y={y}
                width={width - 250}
                height={28}
                rx={8}
                fill={secondaryColor}
                opacity={0.5}
              />
              <rect
                x={150}
                y={y}
                width={barWidth}
                height={28}
                rx={8}
                fill={colors(item, index)}
              />
              {config.showValues !== false && (
                <text
                  x={width - 85}
                  y={y + 22}
                  fill={textColor}
                  fontSize={16}
                  fontWeight={700}
                >
                  {formatInfographicValue(item.value * progress)}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  };

  let content: React.ReactNode = null;

  switch (config.type) {
    case "bar":
      content = renderBar();
      break;
    case "line":
      content = renderLine();
      break;
    case "pie":
      content = renderPie();
      break;
    case "donut":
      content = renderPie(true);
      break;
    case "counter":
      content = renderCounter();
      break;
    case "progress":
      content = renderProgress();
      break;
    case "timeline":
      content = renderTimeline();
      break;
    case "comparison":
      content = renderComparison();
      break;
  }

  return (
    <AbsoluteFill
      style={{
        left: config.x ?? 0,
        top: config.y ?? 0,
        width,
        height,
        backgroundColor,
        overflow: "hidden",
      }}
    >
      {title}
      {content}
    </AbsoluteFill>
  );
};

export default InfographicEngine;
