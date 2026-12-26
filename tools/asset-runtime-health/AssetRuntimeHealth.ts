import type {
  HealthComponent,
  RuntimeHealthReport,
  HealthStatus
} from "./HealthTypes";

import {
  calculateHealthStatus
} from "./HealthUtils";

export class AssetRuntimeHealth {
  private components = new Map<string, HealthComponent>();

  report(
    name: string,
    status: HealthStatus,
    message: string
  ): void {
    this.components.set(name, {
      name,
      status,
      message,
      checkedAt: new Date().toISOString()
    });
  }

  remove(name: string): boolean {
    return this.components.delete(name);
  }

  get(name: string): HealthComponent | undefined {
    return this.components.get(name);
  }

  getAll(): HealthComponent[] {
    return Array.from(this.components.values());
  }

  getReport(): RuntimeHealthReport {
    const components = this.getAll();

    return {
      status: calculateHealthStatus(components),
      components,
      checkedAt: new Date().toISOString()
    };
  }

  clear(): void {
    this.components.clear();
  }
}
