import React from "react";

import {
  LayerGroup,
} from "../engines/layer/LayerEngine";

import {
  LayerItem,
} from "../engines/layer/LayerTypes";

export const DocumentaryLayerExample: React.FC = () => {
  const layers: LayerItem[] = [
    {
      id: "background",
      zIndex: 0,
      children: (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, #071426, #163A59)",
          }}
        />
      ),
    },
    {
      id: "light",
      zIndex: 10,
      opacity: 0.5,
      blendMode: "screen",
      pointerEvents: "none",
      children: (
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            left: 390,
            top: 80,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, #00CFFF55, transparent 70%)",
          }}
        />
      ),
    },
    {
      id: "illustration",
      zIndex: 20,
      children: (
        <div
          style={{
            position: "absolute",
            width: 220,
            height: 220,
            left: 530,
            top: 230,
            borderRadius: 24,
            background: "#164E73",
            border: "2px solid #00D9FF",
            boxShadow: "0 0 30px #00D9FF55",
          }}
        />
      ),
    },
    {
      id: "title",
      zIndex: 30,
      children: (
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 80,
            color: "white",
            fontSize: 48,
            fontWeight: 800,
            letterSpacing: 3,
          }}
        >
          SEJARAH NUSANTARA
        </div>
      ),
    },
  ];

  return (
    <LayerGroup
      layers={layers}
      sortByZIndex
    />
  );
};

export const ClippingLayerExample: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 150,
          width: 500,
          height: 350,
          clipPath:
            "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          background:
            "linear-gradient(135deg, #00D9FF, #123A80)",
          boxShadow: "0 0 40px #00D9FF",
        }}
      />
    </div>
  );
};
