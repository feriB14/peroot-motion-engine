import {MapCamera} from "./MapTypes";

export const MAP_CAMERA_PRESETS: Record<string, MapCamera> = {
  zoomIn: {
    fromZoom: 1,
    zoom: 2.5,
    durationFrames: 90,
  },

  zoomOut: {
    fromZoom: 2.5,
    zoom: 1,
    durationFrames: 90,
  },

  focusLocation: {
    fromX: 0,
    fromY: 0,
    fromZoom: 1,
    x: 180,
    y: 100,
    zoom: 2.5,
    durationFrames: 75,
  },

  cinematicReveal: {
    fromX: -100,
    fromY: 0,
    fromZoom: 2.2,
    x: 0,
    y: 0,
    zoom: 1,
    durationFrames: 120,
  },

  panRight: {
    fromX: -200,
    x: 200,
    fromZoom: 1.3,
    zoom: 1.3,
    durationFrames: 100,
  },

  panLeft: {
    fromX: 200,
    x: -200,
    fromZoom: 1.3,
    zoom: 1.3,
    durationFrames: 100,
  },
};
