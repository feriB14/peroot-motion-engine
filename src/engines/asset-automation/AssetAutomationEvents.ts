import type {
  AssetJob,
  AssetJobResult,
} from "./AssetJobTypes";

export type AssetAutomationEvent =
  | { type: "job-enqueued"; job: AssetJob }
  | { type: "job-started"; job: AssetJob }
  | { type: "job-finished"; result: AssetJobResult }
  | { type: "queue-restored"; count: number }
  | { type: "scheduler-error"; message: string };

export type AssetAutomationListener = (
  event: AssetAutomationEvent
) => void;

export class AssetAutomationEvents {
  private listeners = new Set<AssetAutomationListener>();

  subscribe(listener: AssetAutomationListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emit(event: AssetAutomationEvent): void {
    for (const listener of this.listeners) {
      try {
        listener(event);
      } catch {
        // Listener errors must not stop the worker.
      }
    }
  }

  clear(): void {
    this.listeners.clear();
  }
}
