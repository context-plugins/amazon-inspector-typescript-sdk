import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the status of the request to generate an exclusions preview. */
export const PreviewStatus = {
  WorkInProgress: "WORK_IN_PROGRESS",
  Completed: "COMPLETED",
} as const;
export type PreviewStatus = (typeof PreviewStatus)[keyof typeof PreviewStatus] | (string & {});

export const previewStatusSchema: EnumSchema<PreviewStatus> = s.enumOf<PreviewStatus>(PreviewStatus);
