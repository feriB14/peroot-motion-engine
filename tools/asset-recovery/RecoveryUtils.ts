import type {
  RecoveryAsset,
  RecoveryStatus
} from "./RecoveryTypes";

export function isRecoverable(
  asset: RecoveryAsset
): boolean {
  return asset.status === "quarantined";
}

export function getLatestRecoveryAction(
  asset: RecoveryAsset
): string | undefined {
  return asset.history.at(-1)?.action;
}

export function countByStatus(
  assets: RecoveryAsset[]
): Record<RecoveryStatus, number> {
  return {
    active: assets.filter(a => a.status === "active").length,
    quarantined: assets.filter(a => a.status === "quarantined").length,
    restored: assets.filter(a => a.status === "restored").length,
    archived: assets.filter(a => a.status === "archived").length
  };
}
