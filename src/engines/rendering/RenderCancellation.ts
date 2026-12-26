export class RenderCancellationRegistry {
  private controllers = new Map<string, AbortController>();

  create(jobId: string): AbortController {
    this.cancel(jobId);

    const controller = new AbortController();
    this.controllers.set(jobId, controller);

    return controller;
  }

  cancel(jobId: string): boolean {
    const controller = this.controllers.get(jobId);

    if (!controller) return false;

    controller.abort();
    this.controllers.delete(jobId);

    return true;
  }

  release(jobId: string): void {
    this.controllers.delete(jobId);
  }

  has(jobId: string): boolean {
    return this.controllers.has(jobId);
  }
}
