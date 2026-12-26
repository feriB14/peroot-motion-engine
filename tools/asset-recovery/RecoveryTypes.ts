export type RecoveryStatus =
  | "active"
  | "quarantined"
  | "restored"
  | "archived";

export interface RecoveryHistory {
  action: string;
  timestamp: string;
  details?: string;
}

export interface RecoveryAsset {
  id: string;
  name: string;
  originalPath: string;
  currentPath: string;
  status: RecoveryStatus;
  checksum?: string;
  createdAt: string;
  updatedAt: string;
  history: RecoveryHistory[];
}

export interface RecoverySearchOptions {
  query?: string;
  status?: RecoveryStatus;
}

export interface RecoveryCatalog {
  version: string;
  updatedAt: string;
  assets: RecoveryAsset[];
}

export interface RecoverySummary {
  total: number;
  active: number;
  quarantined: number;
  restored: number;
  archived: number;
}
