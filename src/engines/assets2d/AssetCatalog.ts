import type { AssetDefinition } from "./AssetTypes";

export const ASSET_CATALOG: AssetDefinition[] = [
  {
    id: "office",
    name: "Kantor",
    category: "background",
    kind: "office",
    tags: ["kantor", "kerja", "pekerjaan", "pegawai"],
    width: 1280,
    height: 1920,
  },
  {
    id: "village",
    name: "Suasana Desa",
    category: "background",
    kind: "village",
    tags: ["desa", "kampung", "pedesaan", "rumah"],
    width: 1280,
    height: 720,
  },
  {
    id: "school",
    name: "Sekolah",
    category: "building",
    kind: "school",
    tags: ["sekolah", "pendidikan", "belajar", "guru"],
    width: 400,
    height: 300,
  },
  {
    id: "village_house",
    name: "Rumah Desa",
    category: "building",
    kind: "house",
    tags: ["rumah", "keluarga", "desa", "tempat tinggal"],
    width: 300,
    height: 260,
  },
  {
    id: "tree",
    name: "Pohon",
    category: "nature",
    kind: "tree",
    tags: ["pohon", "hutan", "alam", "taman"],
    width: 180,
    height: 280,
  },
  {
    id: "table",
    name: "Meja",
    category: "furniture",
    kind: "table",
    tags: ["meja", "rumah", "kelas", "kantor"],
    width: 220,
    height: 150,
  },
  {
    id: "chair",
    name: "Kursi",
    category: "furniture",
    kind: "chair",
    tags: ["kursi", "rumah", "kelas", "kantor"],
    width: 120,
    height: 170,
  },
  {
    id: "motorcycle",
    name: "Sepeda Motor",
    category: "transport",
    kind: "motorcycle",
    tags: ["motor", "kendaraan", "jalan", "perjalanan"],
    width: 240,
    height: 150,
  },
  {
    id: "book",
    name: "Buku",
    category: "prop",
    kind: "book",
    tags: ["buku", "belajar", "sekolah", "membaca"],
    width: 100,
    height: 120,
  },
  {
    id: "clock",
    name: "Jam Dinding",
    category: "prop",
    kind: "clock",
    tags: ["jam", "waktu", "kantor", "sekolah"],
    width: 120,
    height: 120,
  },
  {
    id: "road",
    name: "Jalan",
    category: "background",
    kind: "road",
    tags: ["jalan", "kendaraan", "desa", "perjalanan"],
    width: 1280,
    height: 300,
  },
];

export const getAsset = (id: string): AssetDefinition | undefined =>
  ASSET_CATALOG.find((asset) => asset.id === id);

export const searchAssets = (query: string): AssetDefinition[] => {
  const normalized = query.toLowerCase().trim();

  if (!normalized) return [];

  return ASSET_CATALOG.filter((asset) =>
    [asset.id, asset.name, ...asset.tags]
      .some((value) => value.toLowerCase().includes(normalized))
  );
};

export const getAssetsByCategory = (category: string) =>
  ASSET_CATALOG.filter((asset) => asset.category === category);
