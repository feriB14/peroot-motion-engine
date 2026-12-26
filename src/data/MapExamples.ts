import {MapConfig} from "../engines/map/MapTypes";
import {MAP_PRESETS} from "../engines/map/MapPresets";
import {MAP_CAMERA_PRESETS} from "../engines/map/MapCameraPresets";

export const historicalMapExample: MapConfig = {
  width: 1280,
  height: 720,
  viewBoxWidth: 1000,
  viewBoxHeight: 600,
  durationFrames: 180,
  title: "Perjalanan Sejarah",

  style: MAP_PRESETS.historical,

  camera: {
    ...MAP_CAMERA_PRESETS.cinematicReveal,
    startFrame: 0,
  },

  regions: [
    {
      id: "region-a",
      name: "Wilayah A",
      path: "M 180 160 L 300 100 L 430 150 L 400 290 L 280 330 L 170 260 Z",
      fill: "#B99B72",
      stroke: "#E0C49A",
    },
    {
      id: "region-b",
      name: "Wilayah B",
      path: "M 520 170 L 680 130 L 790 230 L 720 350 L 560 330 L 490 250 Z",
      fill: "#92744E",
      stroke: "#E0C49A",
    },
  ],

  routes: [
    {
      id: "journey-1",
      name: "Jalur perjalanan",
      points: [
        {x: 230, y: 220},
        {x: 350, y: 270},
        {x: 480, y: 230},
        {x: 610, y: 280},
      ],
      color: "#FFD166",
      strokeWidth: 5,
      startFrame: 30,
      durationFrames: 90,
      animated: true,
    },
  ],

  points: [
    {
      id: "location-1",
      name: "Lokasi Awal",
      x: 230,
      y: 220,
      color: "#FF7043",
      startFrame: 10,
    },
    {
      id: "location-2",
      name: "Lokasi Tujuan",
      x: 610,
      y: 280,
      color: "#29B6F6",
      startFrame: 100,
    },
  ],

  labels: [
    {
      id: "label-1",
      text: "WILAYAH BARAT",
      x: 250,
      y: 370,
      color: "#FFFFFF",
      fontSize: 18,
    },
    {
      id: "label-2",
      text: "WILAYAH TIMUR",
      x: 570,
      y: 390,
      color: "#FFFFFF",
      fontSize: 18,
    },
  ],
};

export const futuristicMapExample: MapConfig = {
  width: 1280,
  height: 720,
  viewBoxWidth: 1000,
  viewBoxHeight: 600,
  title: "Peta Pergerakan",

  style: MAP_PRESETS.futuristic,

  camera: {
    fromZoom: 1,
    zoom: 1.6,
    fromX: 0,
    x: 80,
    durationFrames: 90,
  },

  regions: [
    {
      id: "zone-1",
      path: "M 150 150 L 350 100 L 430 260 L 300 380 L 160 300 Z",
      fill: "#103B59",
      stroke: "#00E5FF",
      strokeWidth: 3,
    },
  ],

  routes: [
    {
      id: "route-1",
      points: [
        {x: 180, y: 220},
        {x: 270, y: 180},
        {x: 350, y: 250},
      ],
      color: "#00E5FF",
      strokeWidth: 6,
      animated: true,
      durationFrames: 80,
    },
  ],

  points: [
    {
      id: "point-1",
      name: "BASE",
      x: 180,
      y: 220,
      color: "#00E5FF",
    },
    {
      id: "point-2",
      name: "TARGET",
      x: 350,
      y: 250,
      color: "#FF7043",
      startFrame: 80,
    },
  ],
};
