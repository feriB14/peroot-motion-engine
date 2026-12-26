import type {
  AssetDependency,
  AssetDependencyGraph,
  AssetReference,
} from "./AssetDependencyTypes";

export const createDependencyId = (
  source: AssetReference,
  target: AssetReference,
  relation = "uses",
): string => {
  return `${source.type}:${source.id}->${target.type}:${target.id}:${relation}`;
};

export const findDependenciesBySource = (
  dependencies: AssetDependency[],
  id: string,
  type?: AssetReference["type"],
): AssetDependency[] => {
  return dependencies.filter(
    (item) =>
      item.source.id === id &&
      (!type || item.source.type === type),
  );
};

export const findDependenciesByTarget = (
  dependencies: AssetDependency[],
  id: string,
  type?: AssetReference["type"],
): AssetDependency[] => {
  return dependencies.filter(
    (item) =>
      item.target.id === id &&
      (!type || item.target.type === type),
  );
};

export const buildDependencyGraph = (
  dependencies: AssetDependency[],
): AssetDependencyGraph => {
  const nodeMap = new Map<string, AssetReference>();

  for (const dependency of dependencies) {
    nodeMap.set(
      `${dependency.source.type}:${dependency.source.id}`,
      dependency.source,
    );

    nodeMap.set(
      `${dependency.target.type}:${dependency.target.id}`,
      dependency.target,
    );
  }

  return {
    nodes: Array.from(nodeMap.values()),
    dependencies: [...dependencies],
  };
};

export const getAssetDependencyIds = (
  dependencies: AssetDependency[],
  assetId: string,
): string[] => {
  const result = new Set<string>();

  for (const dependency of dependencies) {
    if (
      dependency.source.type === "asset" &&
      dependency.source.id === assetId &&
      dependency.target.type === "asset"
    ) {
      result.add(dependency.target.id);
    }

    if (
      dependency.target.type === "asset" &&
      dependency.target.id === assetId &&
      dependency.source.type === "asset"
    ) {
      result.add(dependency.source.id);
    }
  }

  return Array.from(result);
};

export const getReferenceKey = (
  reference: AssetReference,
): string => `${reference.type}:${reference.id}`;
