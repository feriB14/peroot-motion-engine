import React from "react";
import {
  interpolate,
  useCurrentFrame,
} from "remotion";

import {KineticTextConfig} from "./KineticTextTypes";
import {
  splitKineticText,
  calculateStaggerFrame,
} from "./KineticTextUtils";

type Props = {
  config: KineticTextConfig;
};

export const KineticTextEngine: React.FC<Props> = ({config}) => {
  const frame = useCurrentFrame();

  const {
    text,
    x = 0,
    y = 0,
    width = 1000,
    fontSize = 48,
    fontFamily = "Arial",
    fontWeight = 600,
    color = "#ffffff",
    align = "left",
    letterSpacing = 0,
    lineHeight = 1.2,
    animation = "fade",
    animationDuration = 20,
    stagger = 2,
    split = "none",
    outline,
    outlineWidth = 1,
    shadow,
    revealDirection = "left",
  } = config;

  const parts = splitKineticText(text, split);

  const containerStyle: React.CSSProperties = {
    position: "absolute",
    left: x,
    top: y,
    width,
    fontSize,
    fontFamily,
    fontWeight,
    color,
    textAlign: align,
    letterSpacing,
    lineHeight,
    whiteSpace: split === "none" ? "pre-wrap" : "normal",
    textShadow: shadow,
    WebkitTextStroke: outline
      ? `${outlineWidth}px ${outline}`
      : undefined,
  };

  return (
    <div style={containerStyle}>
      {parts.map((part, index) => {
        const delay = calculateStaggerFrame(index, stagger);
        const localFrame = frame - delay;

        const progress = interpolate(
          localFrame,
          [0, Math.max(1, animationDuration)],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );

        let opacity = 1;
        let transform = "none";
        let filter = "none";
        let clipPath = "none";

        switch (animation) {
          case "fade":
            opacity = progress;
            break;

          case "slideUp":
            opacity = progress;
            transform = `translateY(${(1 - progress) * 35}px)`;
            break;

          case "slideDown":
            opacity = progress;
            transform = `translateY(${(progress - 1) * 35}px)`;
            break;

          case "slideLeft":
            opacity = progress;
            transform = `translateX(${(1 - progress) * 35}px)`;
            break;

          case "slideRight":
            opacity = progress;
            transform = `translateX(${(progress - 1) * 35}px)`;
            break;

          case "scale":
            opacity = progress;
            transform = `scale(${0.5 + progress * 0.5})`;
            break;

          case "blur":
            opacity = progress;
            filter = `blur(${(1 - progress) * 12}px)`;
            break;

          case "reveal":
            if (revealDirection === "left") {
              clipPath = `inset(0 ${(1 - progress) * 100}% 0 0)`;
            } else if (revealDirection === "right") {
              clipPath = `inset(0 0 0 ${(1 - progress) * 100}%)`;
            } else if (revealDirection === "up") {
              clipPath = `inset(${(1 - progress) * 100}% 0 0 0)`;
            } else {
              clipPath = `inset(0 0 ${(1 - progress) * 100}% 0)`;
            }
            break;
        }

        return (
          <span
            key={`${index}-${part}`}
            style={{
              display: split === "none" ? "inline" : "inline-block",
              whiteSpace: "pre",
              opacity,
              transform,
              filter,
              clipPath,
            }}
          >
            {part}
          </span>
        );
      })}
    </div>
  );
};
