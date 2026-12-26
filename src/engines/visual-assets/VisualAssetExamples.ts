import {
  VisualAssetScene,
} from "./VisualAssetTypes";

import {
  VISUAL_ASSET_PRESETS,
} from "./VisualAssetPresets";

import {
  createVisualAssetPipeline,
} from "./VisualAssetPipeline";

export const KELUD_VISUAL_SCENES: VisualAssetScene[] = [
  {
    id: "kelud-01",
    title: "Kerajaan Kediri",
    description:
      "A historical Javanese kingdom surrounded by tropical landscape.",
    visualKeywords: [
      "ancient Javanese palace",
      "traditional architecture",
      "tropical forest",
      "historical atmosphere",
    ],
    location: "Ancient East Java",
  },
  {
    id: "kelud-02",
    title: "Pertemuan Tokoh",
    description:
      "Two legendary characters meet inside a traditional royal hall.",
    visualKeywords: [
      "royal hall",
      "traditional Javanese interior",
      "dramatic lighting",
    ],
    characterIds: [
      "lembu-suro",
      "dewi-kilisuci",
    ],
    location: "Royal palace",
  },
];

export const KELUD_VISUAL_ASSET_PLAN =
  createVisualAssetPipeline(
    KELUD_VISUAL_SCENES,
    VISUAL_ASSET_PRESETS.cinematicLegend,
  );
