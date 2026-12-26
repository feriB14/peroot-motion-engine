import type {
  DiagnosticEntry,
  DiagnosticFilter,
  DiagnosticModule,
  DiagnosticSeverity,
} from "./DiagnosticsTypes";

export class DiagnosticsEngine {
  private entries: DiagnosticEntry[] = [];
  private sequence = 0;

  record(input: Omit<DiagnosticEntry, "id" | "timestamp">): DiagnosticEntry {
    const entry: DiagnosticEntry = {
      ...input,
      id: `diag-${Date.now()}-${++this.sequence}`,
      timestamp: Date.now(),
    };

    this.entries.push(entry);
    return entry;
  }

  info(
    module: DiagnosticModule,
    stage: string,
    message: string,
    projectId?: string,
    jobId?: string
  ): DiagnosticEntry {
    return this.record({
      module, stage, message, severity: "info", projectId, jobId,
    });
  }

  warning(
    module: DiagnosticModule,
    stage: string,
    message: string,
    projectId?: string,
    jobId?: string
  ): DiagnosticEntry {
    return this.record({
      module, stage, message, severity: "warning", projectId, jobId,
    });
  }

  error(
    module: DiagnosticModule,
    stage: string,
    error: unknown,
    projectId?: string,
    jobId?: string
  ): DiagnosticEntry {
    const message = error instanceof Error
      ? error.message
      : String(error);

    const stack = error instanceof Error ? error.stack : undefined;

    return this.record({
      module, stage, message, stack, severity: "error", projectId, jobId,
    });
  }

  critical(
    module: DiagnosticModule,
    stage: string,
    error: unknown,
    projectId?: string,
    jobId?: string
  ): DiagnosticEntry {
    const message = error instanceof Error
      ? error.message
      : String(error);

    const stack = error instanceof Error ? error.stack : undefined;

    return this.record({
      module, stage, message, stack, severity: "critical", projectId, jobId,
    });
  }

  search(filter: DiagnosticFilter = {}): DiagnosticEntry[] {
    let results = this.entries;

    if (filter.projectId) {
      results = results.filter(e => e.projectId === filter.projectId);
    }

    if (filter.jobId) {
      results = results.filter(e => e.jobId === filter.jobId);
    }

    if (filter.module) {
      results = results.filter(e => e.module === filter.module);
    }

    if (filter.severity) {
      results = results.filter(e => e.severity === filter.severity);
    }

    results = [...results].sort((a, b) => b.timestamp - a.timestamp);

    return filter.limit
      ? results.slice(0, Math.max(0, filter.limit))
      : results;
  }

  getById(id: string): DiagnosticEntry | undefined {
    return this.entries.find(e => e.id === id);
  }

  getAll(): DiagnosticEntry[] {
    return [...this.entries];
  }

  getSummary() {
    const summary: Record<DiagnosticSeverity, number> = {
      info: 0,
      warning: 0,
      error: 0,
      critical: 0,
    };

    for (const entry of this.entries) {
      summary[entry.severity]++;
    }

    return {
      total: this.entries.length,
      severity: summary,
    };
  }

  exportJSON(filter: DiagnosticFilter = {}): string {
    return JSON.stringify({
      exportedAt: new Date().toISOString(),
      summary: this.getSummary(),
      entries: this.search(filter),
    }, null, 2);
  }

  clear(): void {
    this.entries = [];
  }
}
