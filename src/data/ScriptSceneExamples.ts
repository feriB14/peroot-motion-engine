import {
  generateScriptScenes,
} from "../engines/script-to-scene/ScriptToSceneEngine";

import {
  SCRIPT_SCENE_PRESETS,
} from "../engines/script-to-scene/ScriptScenePresets";

const script = `
Di Jawa Timur, terdapat sebuah gunung yang menyimpan legenda.
Gunung itu dikenal dengan nama Gunung Kelud.

Kisahnya bermula dari seorang putri bernama Dewi Kilisuci.
Kecantikannya menarik perhatian dua orang sakti.

Konflik muncul ketika kedua pelamar bersaing untuk mendapatkan sang putri.
Persaingan itu berubah menjadi pengkhianatan dan kemarahan.

Puncak cerita terjadi ketika kemarahan membawa kehancuran.
Gunung Kelud kemudian menjadi bagian dari legenda masyarakat.

Hingga kini, kisah Gunung Kelud tetap diwariskan dari generasi ke generasi.
`;

export const KELUD_SCRIPT_SCENES =
  generateScriptScenes(
    "Legenda Gunung Kelud",
    script,
    SCRIPT_SCENE_PRESETS.documentary
  );
