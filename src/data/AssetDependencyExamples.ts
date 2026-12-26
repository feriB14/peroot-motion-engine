import {AssetDependencyEngine} from "../engines/asset-dependency/AssetDependencyEngine";

export const createKeludAssetDependencies = () => {
  const engine = new AssetDependencyEngine();

  const background01 = {
    id: "asset-kelud-01",
    type: "asset" as const,
    name: "Latar Gunung Kelud",
  };

  const background02 = {
    id: "asset-kelud-02",
    type: "asset" as const,
    name: "Latar Kawah Kelud",
  };

  const scene01 = {
    id: "kelud-01",
    type: "scene" as const,
    name: "Pembukaan",
  };

  const scene02 = {
    id: "kelud-02",
    type: "scene" as const,
    name: "Legenda Kelud",
  };

  const lembuSuro = {
    id: "lembu-suro",
    type: "character" as const,
    name: "Lembu Suro",
  };

  engine.add(scene01, background01, "background");
  engine.add(scene02, background02, "background");
  engine.add(scene02, lembuSuro, "character-reference");
  engine.add(scene01, background01, "uses");

  return engine;
};
