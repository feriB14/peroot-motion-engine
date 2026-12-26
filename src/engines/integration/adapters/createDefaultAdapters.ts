import type { ProjectPipelineAdapters } from "../IntegrationTypes";
import { assetCatalogRegistry } from "../../asset-catalog/AssetCatalogRegistry";
import { DefaultAssetAdapter } from "./DefaultAssetAdapter";
import { DefaultAudioAdapter } from "./DefaultAudioAdapter";
import { DefaultCompositionAdapter } from "./DefaultCompositionAdapter";
import { DefaultAutomationAdapter } from "./DefaultAutomationAdapter";

export function createDefaultAdapters(): ProjectPipelineAdapters {
  const catalog = assetCatalogRegistry.create("peroot-default");

  return {
    assets: new DefaultAssetAdapter(catalog),
    audio: new DefaultAudioAdapter(catalog),
    composition: new DefaultCompositionAdapter(),
    automation: new DefaultAutomationAdapter(),
  };
}
