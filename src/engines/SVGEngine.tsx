import React from "react";

export type SVGObjectProps = {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  rotation?: number;
  opacity?: number;
  radius?: number;
  children?: React.ReactNode;
};

export const SVGObject: React.FC<SVGObjectProps> = ({
  x = 0,
  y = 0,
  width = 100,
  height = 100,
  fill = "#159FE8",
  stroke = "none",
  strokeWidth = 0,
  rotation = 0,
  opacity = 1,
  radius = 8,
  children,
}) => {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotation} ${width / 2} ${height / 2})`}
      opacity={opacity}
    >
      {children || (
        <rect
          width={width}
          height={height}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          rx={radius}
        />
      )}
    </g>
  );
};
