export type StorageCategory =
  | "images"
  | "audio"
  | "video"
  | "thumbnails"
  | "fonts"
  | "exports"
  | "temp";

export interface StorageConfig {
  rootDirectory: string;
  projectDirectory: string;
  createDirectories: boolean;
}

export interface StorageLocation {
  category: StorageCategory;
  absolutePath: string;
  relativePath: string;
  exists: boolean;
}

export interface StorageProject {
  projectId: string;
  projectName: string;
  rootPath: string;
  directories: StorageLocation[];
}

export interface StorageSummary {
  rootPath: string;
  totalDirectories: number;
  existingDirectories: number;
  missingDirectories: number;
}
