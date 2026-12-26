import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { getAudioEnergyAtFrame, applyAudioEnergyResponse } from "./audio-analysis/AudioDynamics";

export type ProjectAudioVisualizerConfig = {
  enabled?: boolean;
  type?: "bars" | "wave" | "circle";
  color?: string;
  secondaryColor?: string;
  barCount?: number;
  width?: number;
  height?: number;
  position?: "top" | "center" | "bottom";
  sensitivity?: number;
  startFrame?: number;
  endFrame?: number;
  opacity?: number;

  // Satu array spektrum untuk setiap frame video.
  // Nilai setiap frekuensi berada pada rentang 0 sampai 1.
  spectrumFrames?: number[][];
  energyResponse?: number;
};

type Props = {
  config: ProjectAudioVisualizerConfig;
};

export const ProjectAudioVisualizer: React.FC<Props> = ({
  config,
}) => {
  const frame = useCurrentFrame();

  if (config.enabled === false) return null;

  const start = config.startFrame ?? 0;
  const end = config.endFrame ?? Infinity;

  if (frame < start || frame > end) return null;

  const count = Math.max(8, Math.min(128, config.barCount ?? 32));
  const width = config.width ?? 900;
  const height = config.height ?? 220;
  const sensitivity = config.sensitivity ?? 1;
  const color = config.color ?? "#00E5FF";
  const secondary = config.secondaryColor ?? "#2979FF";

  const spectrumIndex = Math.max(0, frame - start);
  const spectrum = config.spectrumFrames?.[spectrumIndex];
  const audioEnergy = getAudioEnergyAtFrame(
    config.spectrumFrames,
    spectrumIndex
  );

  const values = Array.from({ length: count }, (_, i) => {
    if (spectrum && spectrum.length > 0) {
      const sourceIndex = Math.min(
        spectrum.length - 1,
        Math.floor((i / count) * spectrum.length)
      );

      return applyAudioEnergyResponse(
        Math.max(0, Math.min(1, (spectrum[sourceIndex] ?? 0) * sensitivity)),
        audioEnergy,
        config.energyResponse ?? 0
      );
    }

    // Fallback animasi jika data FFT belum tersedia.
    const wave1 = Math.abs(Math.sin(frame * 0.12 + i * 0.42));
    const wave2 = Math.abs(Math.cos(frame * 0.075 + i * 0.21));
    const wave3 = Math.abs(Math.sin(i * 0.16 + frame * 0.035));

    return Math.min(
      1,
      (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.2) * sensitivity
    );
  });

  const position =
    config.position === "top"
      ? { top: 40 }
      : config.position === "center"
        ? { top: "50%", transform: "translateY(-50%)" }
        : { bottom: 40 };

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        opacity: config.opacity ?? 0.9,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          ...position,
          width,
          height,
        }}
      >
        {config.type === "wave" ? (
          <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
            <polyline
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={values.map((v, i) =>
                `${(i / (count - 1)) * width},${height / 2 - v * height * 0.42}`
              ).join(" ")}
            />
          </svg>
        ) : config.type === "circle" ? (
          <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`}>
            {values.map((v, i) => {
              const angle = (i / count) * Math.PI * 2;
              const radius = Math.min(width, height) * 0.23;
              const outer = radius + v * height * 0.25;
              const cx = width / 2;
              const cy = height / 2;

              return (
                <line
                  key={i}
                  x1={cx + Math.cos(angle) * radius}
                  y1={cy + Math.sin(angle) * radius}
                  x2={cx + Math.cos(angle) * outer}
                  y2={cy + Math.sin(angle) * outer}
                  stroke={color}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              );
            })}
            <circle
              cx={width / 2}
              cy={height / 2}
              r={Math.min(width, height) * 0.2}
              fill="none"
              stroke={secondary}
              strokeWidth="2"
            />
          </svg>
        ) : (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 5,
              width: "100%",
              height: "100%",
            }}
          >
            {values.map((v, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${Math.max(4, v * 100)}%`,
                  borderRadius: 5,
                  background: `linear-gradient(to top, ${secondary}, ${color})`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
