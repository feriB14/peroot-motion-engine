import React from "react";
import { AbsoluteFill } from "remotion";

export const Watermark: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      zIndex: 9999,
      alignItems: "flex-end",
      justifyContent: "flex-start",
      padding: "48px 42px",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 11,
        padding: "9px 15px 9px 10px",
        borderRadius: 30,
        backgroundColor: "rgba(10, 18, 32, 0.48)",
        color: "#FFFFFF",
        fontFamily: "Arial, sans-serif",
        fontSize: 25,
        fontWeight: 700,
        letterSpacing: 0.2,
        opacity: 0.78,
        textShadow: "0 2px 5px rgba(0,0,0,0.5)",
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          backgroundColor: "#1877F2",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <span
          style={{
            color: "white",
            fontFamily: "Arial, sans-serif",
            fontWeight: 900,
            fontSize: 34,
            lineHeight: "32px",
          }}
        >
          f
        </span>
      </div>
      <span>fb.com/akang.verri</span>
    </div>
  </AbsoluteFill>
);

export function withWatermark<P extends object>(
  Component: React.ComponentType<P>
): React.FC<P> {
  const Watermarked: React.FC<P> = (props) => (
    <AbsoluteFill>
      <Component {...props} />
      <Watermark />
    </AbsoluteFill>
  );

  Watermarked.displayName = "WatermarkedVideo";
  return Watermarked;
}
