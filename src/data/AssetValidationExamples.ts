import {createSampleAssetCatalog} from "./AssetCatalogExamples";
import {AssetValidationEngine} from "../engines/asset-validation/AssetValidationEngine";
import {ASSET_VALIDATION_PRESETS} from "../engines/asset-validation/AssetValidationPresets";

export const createAssetValidationExample = () => {
  const catalog = createSampleAssetCatalog();
  const validator = new AssetValidationEngine();

  return validator.validate(
    catalog.getAll(),
    ASSET_VALIDATION_PRESETS.production,
  );
};
