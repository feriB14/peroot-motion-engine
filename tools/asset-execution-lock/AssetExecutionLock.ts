import type {
  ExecutionLock,
  LockConfig,
  LockResult
} from "./LockTypes";

import {
  createLockOwner,
  isLockExpired
} from "./LockUtils";

export class AssetExecutionLock {
  private locks = new Map<string, ExecutionLock>();

  constructor(
    private config: LockConfig
  ) {}

  acquire(
    key: string,
    ttlMs = this.config.defaultTtlMs
  ): LockResult {
    if (!key.trim()) {
      return {
        acquired: false,
        message: "Kunci tidak boleh kosong."
      };
    }

    if (!Number.isFinite(ttlMs) || ttlMs <= 0) {
      return {
        acquired: false,
        message: "Durasi lock tidak valid."
      };
    }

    const existing = this.locks.get(key);

    if (
      existing &&
      !isLockExpired(existing.expiresAt)
    ) {
      return {
        acquired: false,
        lock: existing,
        message: "Pekerjaan sedang dikunci."
      };
    }

    const lock: ExecutionLock = {
      key,
      owner: createLockOwner(),
      acquiredAt: new Date().toISOString(),
      expiresAt: Date.now() + ttlMs
    };

    this.locks.set(key, lock);

    return {
      acquired: true,
      lock,
      message: "Lock berhasil diperoleh."
    };
  }

  release(key: string, owner: string): boolean {
    const lock = this.locks.get(key);

    if (!lock || lock.owner !== owner) {
      return false;
    }

    return this.locks.delete(key);
  }

  isLocked(key: string): boolean {
    const lock = this.locks.get(key);

    if (!lock) return false;

    if (isLockExpired(lock.expiresAt)) {
      this.locks.delete(key);
      return false;
    }

    return true;
  }

  getActiveLocks(): ExecutionLock[] {
    const now = Date.now();

    for (const [key, lock] of this.locks) {
      if (isLockExpired(lock.expiresAt, now)) {
        this.locks.delete(key);
      }
    }

    return Array.from(this.locks.values());
  }

  clear(): void {
    this.locks.clear();
  }
}
