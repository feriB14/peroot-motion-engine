import React from "react";

import {
  SVGPathEngine,
} from "../engines/svg-morph/SVGPathEngine";

import {
  SVGPathPresets,
} from "../engines/svg-morph/SVGPathPresets";

export const SVGLineDrawExample: React.FC = () => {
  return (
    <SVGPathEngine
      {...SVGPathPresets.lineDraw}
    />
  );
};

export const SVGCircleMorphExample: React.FC = () => {
  return (
    <SVGPathEngine
      {...SVGPathPresets.circleToSquare}
    />
  );
};

export const SVGWaveMorphExample: React.FC = () => {
  return (
    <SVGPathEngine
      {...SVGPathPresets.waveMorph}
      loop
    />
  );
};

export const SVGTriangleMorphExample: React.FC = () => {
  return (
    <SVGPathEngine
      {...SVGPathPresets.triangleMorph}
      reverse
    />
  );
};
