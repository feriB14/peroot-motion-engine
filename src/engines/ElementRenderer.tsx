import React from "react";
import { Img } from "remotion";

import { VideoElement } from "./VideoTypes";
import { TextEngine } from "./TextEngine";
import { SVGObject } from "./SVGEngine";
import { AnimationEngine } from "./AnimationEngine";
import { EffectsEngine } from "./EffectsEngine";
import { assetRegistry } from "./AssetRegistry";

type ElementRendererProps = {
  element: VideoElement;
};

export const ElementRenderer: React.FC<ElementRendererProps> = ({
  element,
}) => {
  const {
    type,
    x = 0,
    y = 0,
    width = 100,
    height = 100,
  } = element;

  let content: React.ReactNode = null;

  if (type === "text") {
    content = (
      <TextEngine
        text={element.text ?? ""}
        x={x}
        y={y}
        maxWidth={width}
        fontSize={element.fontSize}
        fontFamily={element.fontFamily}
        fontWeight={element.fontWeight}
        color={element.color}
        textAlign={element.textAlign}
        animation={element.animation}
        animationDuration={element.animationDuration}
      />
    );
  }

  if (type === "image" && element.assetId) {
    const asset = assetRegistry.get(element.assetId);

    content = (
      <Img
        src={asset.src}
        style={{
          position: "absolute",
          left: x,
          top: y,
          width,
          height,
          objectFit: "cover",
        }}
      />
    );
  }

  if (type === "shape") {
    content = (
      <svg
        style={{
          position: "absolute",
          left: x,
          top: y,
          overflow: "visible",
        }}
        width={width}
        height={height}
      >
        <SVGObject
          width={width}
          height={height}
          fill={element.fill}
          radius={element.radius}
        />
      </svg>
    );
  }

  if (!content) return null;

  return (
    <EffectsEngine effects={element.effects}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      >
        <AnimationEngine
          {...(element.motion ?? { type: "none" })}
        >
          {content}
        </AnimationEngine>
      </div>
    </EffectsEngine>
  );
};
