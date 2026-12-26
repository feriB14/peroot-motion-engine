import type {
  AssetDependency,
  AssetDependencyGraph,
  AssetReference,
  DependencyValidationResult,
} from "./AssetDependencyTypes";

import {
  buildDependencyGraph,
  createDependencyId,
  findDependenciesBySource,
  findDependenciesByTarget,
  getReferenceKey,
} from "./AssetDependencyUtils";

export class AssetDependencyEngine {
  private dependencies = new Map<string, AssetDependency>();

  add(
    source: AssetReference,
    target: AssetReference,
    relation = "uses",
  ): AssetDependency {
    const id = createDependencyId(source, target, relation);
    const existing = this.dependencies.get(id);

    if (existing) return existing;

    const dependency: AssetDependency = {
      id,
      source: {...source},
      target: {...target},
      relation,
      createdAt: Date.now(),
    };

    this.dependencies.set(id, dependency);
    return dependency;
  }

  remove(id: string): boolean {
    return this.dependencies.delete(id);
  }

  removeByReference(reference: AssetReference): number {
    const key = getReferenceKey(reference);
    let removed = 0;

    for (const [id, dependency] of this.dependencies) {
      if (
        getReferenceKey(dependency.source) === key ||
        getReferenceKey(dependency.target) === key
      ) {
        this.dependencies.delete(id);
        removed++;
      }
    }

    return removed;
  }

  getAll(): AssetDependency[] {
    return Array.from(this.dependencies.values());
  }

  getBySource(
    id: string,
    type?: AssetReference["type"],
  ): AssetDependency[] {
    return findDependenciesBySource(this.getAll(), id, type);
  }

  getByTarget(
    id: string,
    type?: AssetReference["type"],
  ): AssetDependency[] {
    return findDependenciesByTarget(this.getAll(), id, type);
  }

  getReferencesTo(
    id: string,
    type: AssetReference["type"],
  ): AssetReference[] {
    return this.getByTarget(id, type).map((item) => item.source);
  }

  getGraph(): AssetDependencyGraph {
    return buildDependencyGraph(this.getAll());
  }

  validate(knownReferences: AssetReference[]): DependencyValidationResult {
    const known = new Set(knownReferences.map(getReferenceKey));
    const missing = new Map<string, AssetReference>();
    const duplicateIds: string[] = [];

    const seen = new Set<string>();

    for (const dependency of this.getAll()) {
      if (!known.has(getReferenceKey(dependency.source))) {
        missing.set(getReferenceKey(dependency.source), dependency.source);
      }

      if (!known.has(getReferenceKey(dependency.target))) {
        missing.set(getReferenceKey(dependency.target), dependency.target);
      }

      if (seen.has(dependency.id)) {
        duplicateIds.push(dependency.id);
      }

      seen.add(dependency.id);
    }

    return {
      valid: missing.size === 0 && duplicateIds.length === 0,
      missingReferences: Array.from(missing.values()),
      duplicateDependencies: duplicateIds,
      cycles: [],
    };
  }

  clear(): void {
    this.dependencies.clear();
  }

  get size(): number {
    return this.dependencies.size;
  }
}
