import React from "react";

import {
  LayerProps,
  LayerGroupProps,
} from "./LayerTypes";

import {
  getLayerStyle,
  sortLayers,
} from "./LayerUtils";

export const LayerEngine: React.FC<LayerProps> = ({
  children,
  style,
  ...config
}) => {
  const layerStyle = getLayerStyle(config);

  return (
    <div
      data-layer-id={config.id}
      data-layer-name={config.name}
      style={{
        ...layerStyle,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const LayerGroup: React.FC<LayerGroupProps> = ({
  layers,
  sortByZIndex = true,
  style,
  className,
}) => {
  const orderedLayers = sortByZIndex
    ? sortLayers(layers)
    : layers;

  return (
    <div
      className={className}
      style={{
        position: "absolute",
        inset: 0,
        isolation: "isolate",
        overflow: "hidden",
        ...style,
      }}
    >
      {orderedLayers.map((layer) => (
        <LayerEngine
          key={layer.id}
          {...layer}
        >
          {layer.children}
        </LayerEngine>
      ))}
    </div>
  );
};
