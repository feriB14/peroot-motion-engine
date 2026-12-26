export type QualityIssueSeverity = "error" | "warning";

export type QualityIssue = {
  code: string;
  severity: QualityIssueSeverity;
  message: string;
  location?: string;
};

export type QualityControlResult = {
  valid: boolean;
  errors: QualityIssue[];
  warnings: QualityIssue[];
  checkedAt: number;
  projectDurationFrames: number;
  sceneCount: number;
  elementCount: number;
  audioCount: number;
};
