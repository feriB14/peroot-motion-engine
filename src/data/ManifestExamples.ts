import {
  createVisualAssetManifest,
  addManifestScene,
} from "../engines/asset-manifest/ManifestEngine";

import {
  KELUD_VISUAL_ASSET_PLAN,
} from "../engines/visual-assets/VisualAssetExamples";

export const KELUD_ASSET_MANIFEST =
  addManifestScene(
    addManifestScene(
      createVisualAssetManifest(
        "Legenda Gunung Kelud",
        KELUD_VISUAL_ASSET_PLAN.assets,
      ),
      {
        id: "kelud-01",
        title: "Kerajaan Kediri",
        assetIds: ["asset-kelud-01"],
      },
    ),
    {
      id: "kelud-02",
      title: "Pertemuan Tokoh",
      assetIds: ["asset-kelud-02"],
    },
  );
