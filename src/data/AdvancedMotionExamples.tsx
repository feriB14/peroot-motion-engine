import React from "react";

import AdvancedMotionEngine, {
  MotionStaggerItem,
} from "../engines/advanced-motion/AdvancedMotionEngine";

import {
  ADVANCED_MOTION_PRESETS,
} from "../engines/advanced-motion/AdvancedMotionPresets";

const panelStyle: React.CSSProperties = {
  width: 420,
  height: 120,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#102A43",
  border: "2px solid #00E5FF",
  borderRadius: 16,
  color: "#FFFFFF",
  fontSize: 36,
  fontWeight: 800,
};

export const CinematicMotionExample = () => {
  return (
    <AdvancedMotionEngine
      {...ADVANCED_MOTION_PRESETS.cinematicZoom}
      style={{
        position: "absolute",
        left: 400,
        top: 250,
      }}
    >
      <div style={panelStyle}>
        HISTORY
      </div>
    </AdvancedMotionEngine>
  );
};

export const SpringMotionExample = () => {
  return (
    <AdvancedMotionEngine
      {...ADVANCED_MOTION_PRESETS.springEntrance}
      style={{
        position: "absolute",
        left: 400,
        top: 250,
      }}
    >
      <div style={panelStyle}>
        SPRING MOTION
      </div>
    </AdvancedMotionEngine>
  );
};

export const StaggerMotionExample = () => {
  const items = ["HISTORY", "CULTURE", "CIVILIZATION"];

  return (
    <>
      {items.map((item, index) => (
        <MotionStaggerItem
          key={item}
          index={index}
          staggerFrames={12}
          from={{x: -150, opacity: 0}}
          to={{x: 0, opacity: 1}}
          durationFrames={45}
          easing="back"
          style={{
            position: "absolute",
            left: 400,
            top: 180 + index * 100,
          }}
        >
          <div style={panelStyle}>
            {item}
          </div>
        </MotionStaggerItem>
      ))}
    </>
  );
};
