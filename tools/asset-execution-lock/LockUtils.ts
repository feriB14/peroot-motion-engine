export function createLockOwner(): string {
  return `owner_${Date.now()}_${Math.random()
    .toString(36).slice(2, 8)}`;
}

export function isLockExpired(
  expiresAt: number,
  now = Date.now()
): boolean {
  return expiresAt <= now;
}
