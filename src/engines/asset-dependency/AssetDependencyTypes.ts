export type AssetDependencyType =
  | "asset"
  | "scene"
  | "character"
  | "element";

export interface AssetReference {
  id: string;
  type: AssetDependencyType;
  name?: string;
}

export interface AssetDependency {
  id: string;
  source: AssetReference;
  target: AssetReference;
  relation?: string;
  createdAt: number;
}

export interface AssetDependencyGraph {
  nodes: AssetReference[];
  dependencies: AssetDependency[];
}

export interface DependencyValidationResult {
  valid: boolean;
  missingReferences: AssetReference[];
  duplicateDependencies: string[];
  cycles: string[][];
}
