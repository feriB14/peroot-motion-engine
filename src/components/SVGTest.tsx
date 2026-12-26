import React from "react";
import { AbsoluteFill } from "remotion";
import { SVGObject } from "../engines/SVGEngine";
import { MotionGroup } from "../engines/MotionEngine";

export const SVGTest: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#07111F",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
      >
        {/* Objek pertama: bergerak dari kiri */}
        <MotionGroup
          from={{
            x: -300,
            y: 0,
            rotation: -90,
            scale: 0.3,
            opacity: 0,
          }}
          to={{
            x: 350,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
          }}
          startFrame={0}
          durationFrames={60}
        >
          <SVGObject
            x={0}
            y={0}
            width={120}
            height={120}
            fill="#159FE8"
          />
        </MotionGroup>

        {/* Objek kedua: bergerak dari kanan */}
        <MotionGroup
          from={{
            x: 300,
            y: 150,
            rotation: 90,
            scale: 0.3,
            opacity: 0,
          }}
          to={{
            x: 650,
            y: 150,
            rotation: 0,
            scale: 1,
            opacity: 1,
          }}
          startFrame={20}
          durationFrames={70}
        >
          <SVGObject
            x={0}
            y={0}
            width={120}
            height={120}
            fill="#00D4FF"
          />
        </MotionGroup>
      </svg>
    </AbsoluteFill>
  );
};
