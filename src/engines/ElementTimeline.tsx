import React from "react";
import {
  Sequence,
} from "remotion";

import {
  VideoElement,
} from "./VideoTypes";

import {
  createElementTimeline,
} from "./TimelineUtils";

import {
  ElementRenderer,
} from "./ElementRenderer";

type ElementTimelineProps = {
  elements: VideoElement[];
  sceneDuration: number;
};

export const ElementTimeline: React.FC<
  ElementTimelineProps
> = ({
  elements,
  sceneDuration,
}) => {
  const timeline = createElementTimeline(
    elements,
    sceneDuration
  );

  return (
    <>
      {timeline.map((item) => (
        <Sequence
          key={item.id}
          from={item.startFrame}
          durationInFrames={item.durationFrames}
          layout="none"
        >
          <ElementRenderer
            element={item.item}
          />
        </Sequence>
      ))}
    </>
  );
};
