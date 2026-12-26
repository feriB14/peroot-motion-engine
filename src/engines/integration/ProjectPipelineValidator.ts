import type { VideoProject } from "../VideoTypes";
import type { ProjectValidationResult } from "./IntegrationTypes";
import { ProjectQualityControl } from "../quality-control";

export class ProjectPipelineValidator {
  private qualityControl = new ProjectQualityControl();

  validate(project: VideoProject): ProjectValidationResult {
    const result = this.qualityControl.validate(project);

    return {
      valid: result.valid,
      errors: result.errors.map((item) => item.message),
      warnings: result.warnings.map((item) => item.message),
    };
  }

  validateDetailed(project: VideoProject) {
    return this.qualityControl.validate(project);
  }
}

export function validateProjectForPipeline(
  project: VideoProject
): ProjectValidationResult {
  return new ProjectPipelineValidator().validate(project);
}
