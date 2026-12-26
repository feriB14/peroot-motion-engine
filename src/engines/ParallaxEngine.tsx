import React from "react";
import {AbsoluteFill} from "remotion";

import {
  ParallaxObject,
  ParallaxCamera,
} from "./ParallaxTypes";

import {
  calculateParallaxPosition,
  sortParallaxObjects,
} from "./ParallaxUtils";

type Props = {
  objects: ParallaxObject[];
  camera?: ParallaxCamera;
  renderObject: (object: ParallaxObject) => React.ReactNode;
};

export const ParallaxEngine: React.FC<Props> = ({
  objects,
  camera = {},
  renderObject,
}) => {
  const sortedObjects = sortParallaxObjects(objects);

  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      {sortedObjects.map((object) => {
        const position = calculateParallaxPosition(
          object,
          camera,
        );

        return (
          <div
            key={object.id}
            style={{
              position: "absolute",
              left: position.x,
              top: position.y,
              width: object.width,
              height: object.height,
              transform: `scale(${object.scale || 1}) rotate(${object.rotation || 0}deg)`,
              opacity: object.opacity ?? 1,
              transformOrigin: "center center",
            }}
          >
            {renderObject(object)}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
