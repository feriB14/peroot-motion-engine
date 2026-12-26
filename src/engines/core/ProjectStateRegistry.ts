export type ProjectStateEvent<T> = {
  type: "created" | "updated" | "removed";
  projectId: string;
  revision: number;
  project?: T;
};

export type ProjectStateListener<T> = (
  event: ProjectStateEvent<T>
) => void;

export class ProjectStateRegistry<
  T extends { id: string }
> {
  private projects = new Map<string, T>();
  private listeners = new Set<ProjectStateListener<T>>();
  private revisions = new Map<string, number>();

  register(project: T): T {
    if (this.projects.has(project.id)) {
      throw new Error(`Project already exists: ${project.id}`);
    }

    this.projects.set(project.id, project);
    this.emit(project.id, "created", project);
    return project;
  }

  update(project: T): T {
    if (!this.projects.has(project.id)) {
      throw new Error(`Project not found: ${project.id}`);
    }

    this.projects.set(project.id, project);
    this.emit(project.id, "updated", project);
    return project;
  }

  get(projectId: string): T | undefined {
    return this.projects.get(projectId);
  }

  has(projectId: string): boolean {
    return this.projects.has(projectId);
  }

  remove(projectId: string): boolean {
    const project = this.projects.get(projectId);
    if (!project) return false;

    this.projects.delete(projectId);
    this.emit(projectId, "removed", project);
    return true;
  }

  getAll(): T[] {
    return Array.from(this.projects.values());
  }

  getRevision(projectId: string): number {
    return this.revisions.get(projectId) ?? 0;
  }

  subscribe(listener: ProjectStateListener<T>): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  clear(): void {
    for (const id of this.projects.keys()) {
      this.remove(id);
    }
  }

  private emit(
    projectId: string,
    type: ProjectStateEvent<T>["type"],
    project: T
  ): void {
    const revision = this.getRevision(projectId) + 1;
    this.revisions.set(projectId, revision);

    const event: ProjectStateEvent<T> = {
      type,
      projectId,
      revision,
      project,
    };

    for (const listener of this.listeners) {
      try {
        listener(event);
      } catch {
        // Listener failures must not interrupt project operations.
      }
    }
  }
}
