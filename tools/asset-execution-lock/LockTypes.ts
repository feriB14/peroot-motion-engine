export interface ExecutionLock {
  key: string;
  owner: string;
  acquiredAt: string;
  expiresAt: number;
}

export interface LockConfig {
  defaultTtlMs: number;
}

export interface LockResult {
  acquired: boolean;
  lock?: ExecutionLock;
  message: string;
}
