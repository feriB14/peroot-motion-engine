export type DiagnosticSeverity = "info" | "warning" | "error" | "critical";

export type DiagnosticModule =
  | "asset"
  | "audio"
  | "composition"
  | "bundle"
  | "render"
  | "pipeline"
  | "quality-control"
  | "system";

export type DiagnosticEntry = {
  id: string;
  projectId?: string;
  jobId?: string;
  module: DiagnosticModule;
  stage: string;
  severity: DiagnosticSeverity;
  message: string;
  stack?: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
};

export type DiagnosticFilter = {
  projectId?: string;
  jobId?: string;
  module?: DiagnosticModule;
  severity?: DiagnosticSeverity;
  limit?: number;
};
