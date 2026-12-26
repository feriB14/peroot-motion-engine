import type { RenderJobInput } from "./RenderTypes";

export type RenderValidation = {
  valid: boolean;
  errors: string[];
};

export const validateRenderInput = (
  input: RenderJobInput
): RenderValidation => {
  const errors: string[] = [];

  if (!input.serveUrl?.trim()) {
    errors.push("serveUrl wajib diisi.");
  }

  if (!input.compositionId?.trim()) {
    errors.push("compositionId wajib diisi.");
  }

  if (!input.outputLocation?.trim()) {
    errors.push("outputLocation wajib diisi.");
  }

  if (
    input.profile?.crf !== undefined &&
    (input.profile.crf < 0 || input.profile.crf > 51)
  ) {
    errors.push("CRF harus berada pada rentang 0–51.");
  }

  if (
    input.profile?.scale !== undefined &&
    (!Number.isFinite(input.profile.scale) ||
      input.profile.scale <= 0 ||
      input.profile.scale > 2)
  ) {
    errors.push("Scale harus lebih besar dari 0 dan maksimal 2.");
  }

  if (
    input.profile?.concurrency !== undefined &&
    (!Number.isInteger(input.profile.concurrency) ||
      input.profile.concurrency < 1)
  ) {
    errors.push("Concurrency minimal 1.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
