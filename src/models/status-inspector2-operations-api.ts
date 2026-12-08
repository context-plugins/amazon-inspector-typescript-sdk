import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the status of the request to generate an assessment report. */
export const StatusInspector2OperationsApi = {
  WorkInProgress: "WORK_IN_PROGRESS",
  Failed: "FAILED",
  Completed: "COMPLETED",
} as const;
export type StatusInspector2OperationsApi =
  | (typeof StatusInspector2OperationsApi)[keyof typeof StatusInspector2OperationsApi]
  | (string & {});

export const statusInspector2OperationsApiSchema: EnumSchema<StatusInspector2OperationsApi> =
  s.enumOf<StatusInspector2OperationsApi>(StatusInspector2OperationsApi);
