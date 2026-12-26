import type React from "react";

import {
  LayerConfig,
  LayerItem,
} from "./LayerTypes";

export const sortLayers = (
  layers: LayerItem[]
): LayerItem[] => {
  return [...layers].sort(
    (a, b) => (a.zIndex ?? 0) - (b.zIndex ?? 0)
  );
};

export const getLayerOpacity = (
  opacity = 1,
  visible = true
): number => {
  if (!visible) return 0;

  return Math.max(0, Math.min(1, opacity));
};

export const getLayerTransform = (
  config: LayerConfig
): string => {
  return [
    `translate(${config.x ?? 0}px, ${config.y ?? 0}px)`,
    `rotate(${config.rotation ?? 0}deg)`,
    `scale(${config.scale ?? 1})`,
  ].join(" ");
};

export const getLayerStyle = (
  config: LayerConfig
): React.CSSProperties => {
  return {
    position: "absolute",
    left: 0,
    top: 0,
    zIndex: config.zIndex ?? 0,
    display: config.visible === false ? "none" : "block",
    opacity: getLayerOpacity(config.opacity, config.visible),
    mixBlendMode: config.blendMode ?? "normal",
    width: config.width,
    height: config.height,
    transform: getLayerTransform(config),
    transformOrigin: config.transformOrigin ?? "center center",
    clipPath: config.clipPath,
    maskImage: config.maskImage,
    filter: config.filter,
    pointerEvents: config.pointerEvents ?? "auto",
  };
};

export const findLayer = (
  layers: LayerItem[],
  id: string
): LayerItem | undefined => {
  return layers.find((layer) => layer.id === id);
};

export const getVisibleLayers = (
  layers: LayerItem[]
): LayerItem[] => {
  return layers.filter((layer) => layer.visible !== false);
};

export const getHighestLayerIndex = (
  layers: LayerItem[]
): number => {
  if (layers.length === 0) return 0;

  return Math.max(
    ...layers.map((layer) => layer.zIndex ?? 0)
  );
};
