import type {
  HealthComponent,
  HealthStatus
} from "./HealthTypes";

export function calculateHealthStatus(
  components: HealthComponent[]
): HealthStatus {
  if (
    components.some(
      component => component.status === "unavailable"
    )
  ) {
    return "unavailable";
  }

  if (
    components.some(
      component => component.status === "degraded"
    )
  ) {
    return "degraded";
  }

  return "healthy";
}
