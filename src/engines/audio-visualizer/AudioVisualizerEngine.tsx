import React from "react";
import {useCurrentFrame} from "remotion";

import {
  AudioVisualizerProps,
} from "./AudioVisualizerTypes";

import {
  getAudioFrame,
  getFrequencyValue,
  getSmoothedValues,
  createWaveformPath,
  createCircularPoints,
  clampAudioValue,
} from "./AudioVisualizerUtils";

export const AudioVisualizerEngine: React.FC<
  AudioVisualizerProps
> = ({
  type,
  data,
  startFrame = 0,
  color = "#00D9FF",
  secondaryColor = "#8A2EFF",
  backgroundColor = "transparent",
  width = 1280,
  height = 720,
  barCount = 48,
  sensitivity = 1,
  smoothing = 0.3,
  radius = 120,
  strokeWidth = 4,
  opacity = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const audioFrame = getAudioFrame(
    data,
    frame - startFrame
  );

  const frequencies = getSmoothedValues(
    Array.from({length: barCount}, (_, index) => {
      const sourceIndex = Math.floor(
        (index / Math.max(1, barCount)) *
        audioFrame.frequencies.length
      );

      return getFrequencyValue(
        audioFrame.frequencies,
        sourceIndex,
        sensitivity
      );
    }),
    smoothing
  );

  const amplitude = clampAudioValue(
    audioFrame.amplitude * sensitivity
  );

  const commonStyle: React.CSSProperties = {
    display: "block",
    background: backgroundColor,
    opacity,
    ...style,
  };

  if (type === "waveform") {
    const path = createWaveformPath(
      audioFrame.waveform,
      width,
      height
    );

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={commonStyle}
      >
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "circular") {
    const centerX = width / 2;
    const centerY = height / 2;

    const points = createCircularPoints(
      frequencies,
      centerX,
      centerY,
      radius,
      sensitivity
    );

    const pulseRadius = radius * (
      0.65 + amplitude * 0.5
    );

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={commonStyle}
      >
        <circle
          cx={centerX}
          cy={centerY}
          r={pulseRadius}
          fill="none"
          stroke={secondaryColor}
          strokeWidth={strokeWidth}
          opacity={0.6}
        />

        <polygon
          points={points}
          fill={`${color}22`}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
        />

        <circle
          cx={centerX}
          cy={centerY}
          r={8 + amplitude * 18}
          fill={color}
        />
      </svg>
    );
  }

  const gap = type === "spectrum" ? 3 : 5;
  const barWidth = Math.max(
    1,
    (width - gap * (barCount - 1)) / barCount
  );

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={commonStyle}
    >
      {frequencies.map((value, index) => {
        const barHeight = Math.max(
          2,
          value * height * 0.85
        );

        const x = index * (barWidth + gap);
        const y = height - barHeight;

        const barColor =
          type === "spectrum" && index > barCount * 0.65
            ? secondaryColor
            : color;

        return (
          <rect
            key={index}
            x={x}
            y={y}
            width={barWidth}
            height={barHeight}
            rx={type === "spectrum" ? 3 : 2}
            fill={barColor}
          />
        );
      })}
    </svg>
  );
};
