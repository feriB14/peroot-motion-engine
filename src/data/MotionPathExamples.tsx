import React from "react";

import {
  MotionPathEngine,
  MotionPathGuide,
} from "../engines/motion-path/MotionPathEngine";

import {
  MotionPathPresets,
} from "../engines/motion-path/MotionPathPresets";

export const MotionPathTravelExample: React.FC = () => {
  const path = MotionPathPresets.linearLeftToRight;

  return (
    <>
      <MotionPathGuide
        type={path.type}
        points={path.points}
      />

      <MotionPathEngine
        {...path}
        rotateToPath
      >
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: 16,
            background: "#00D9FF",
            boxShadow: "0 0 25px #00D9FF",
          }}
        />
      </MotionPathEngine>
    </>
  );
};

export const MotionPathArcExample: React.FC = () => {
  const path = MotionPathPresets.arcUpward;

  return (
    <>
      <MotionPathGuide
        type={path.type}
        points={path.points}
        color="#FFB000"
      />

      <MotionPathEngine
        {...path}
        rotateToPath
        fromScale={0.5}
        toScale={1}
      >
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: "50%",
            background: "#FFB000",
            boxShadow: "0 0 30px #FFB000",
          }}
        />
      </MotionPathEngine>
    </>
  );
};
