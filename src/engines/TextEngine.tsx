import React from "react";
import {
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";

import {
  TextEngineProps,
} from "./TextTypes";

export const TextEngine: React.FC<TextEngineProps> = ({
  text,
  fontSize = 48,
  fontFamily = "Arial, sans-serif",
  fontWeight = 400,
  color = "#FFFFFF",
  textAlign = "center",
  lineHeight = 1.3,
  letterSpacing = 0,
  maxWidth = 1000,
  x = 0,
  y = 0,
  animation = "fade",
  animationDuration = 30,
  animationStart = 0,
  className,
}) => {
  const frame = useCurrentFrame();

  const duration = Math.max(
    1,
    animationDuration
  );

  const progress = interpolate(
    frame,
    [animationStart, animationStart + duration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  let opacity = 1;
  let transform = "none";
  let visibleText = text;

  if (animation === "fade") {
    opacity = progress;
  }

  if (animation === "slide") {
    const offset = (1 - progress) * 80;
    transform = `translateY(${offset}px)`;
    opacity = progress;
  }

  if (animation === "zoom") {
    const scale = 0.5 + progress * 0.5;
    transform = `scale(${scale})`;
    opacity = progress;
  }

  if (animation === "typewriter") {
    const characterCount = Math.floor(
      progress * text.length
    );

    visibleText = text.slice(
      0,
      characterCount
    );
  }

  return (
    <div
      className={className}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: maxWidth,
        maxWidth: "100%",
        color,
        fontSize,
        fontFamily,
        fontWeight,
        textAlign,
        lineHeight,
        letterSpacing,
        whiteSpace: "pre-wrap",
        overflowWrap: "break-word",
        opacity,
        transform,
      }}
    >
      {visibleText}
    </div>
  );
};
