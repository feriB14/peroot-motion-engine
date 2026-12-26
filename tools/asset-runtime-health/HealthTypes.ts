export type HealthStatus =
  | "healthy"
  | "degraded"
  | "unavailable";

export interface HealthComponent {
  name: string;
  status: HealthStatus;
  message: string;
  checkedAt: string;
}

export interface RuntimeHealthReport {
  status: HealthStatus;
  components: HealthComponent[];
  checkedAt: string;
}
