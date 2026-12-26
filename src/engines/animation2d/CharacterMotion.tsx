import React from "react";

interface CharacterMotionProps {
  frame: number;
  pose?: string;
  children: React.ReactNode;
}

export const CharacterMotion: React.FC<CharacterMotionProps> = ({
  frame,
  pose = "stand",
  children,
}) => {
  const action = pose.toLowerCase();
  const running = /run|running/.test(action);
  const walking = /walk|walking/.test(action);
  const working = /work|working|sit|sitting/.test(action);

  const speed = running ? 2.8 : walking ? 1.8 : working ? 1.2 : 0.8;
  const amplitude = running ? 13 : walking ? 6 : working ? 2.5 : 2;
  const bob = Math.sin(frame / speed) * amplitude;
  const lean = working
    ? Math.sin(frame / 9) * 2
    : walking
      ? Math.sin(frame / 5) * 3
      : running
        ? 5 + Math.sin(frame / 3) * 4
        : Math.sin(frame / 18);

  const scale = running
    ? 1 + Math.abs(Math.sin(frame / 3)) * 0.025
    : 1 + Math.sin(frame / 12) * 0.006;

  return (
    <g
      transform={`translate(0 ${bob}) rotate(${lean}) scale(${scale})`}
      style={{ transformBox: "fill-box", transformOrigin: "center bottom" }}
    >
      {children}
    </g>
  );
};
