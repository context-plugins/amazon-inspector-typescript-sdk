import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the on-demand scan. */
export const ScanStatusInspector2OndemandApi = {
  InProgress: "IN_PROGRESS",
  Successful: "SUCCESSFUL",
  Failed: "FAILED",
} as const;
export type ScanStatusInspector2OndemandApi =
  | (typeof ScanStatusInspector2OndemandApi)[keyof typeof ScanStatusInspector2OndemandApi]
  | (string & {});

export const scanStatusInspector2OndemandApiSchema: EnumSchema<ScanStatusInspector2OndemandApi> =
  s.enumOf<ScanStatusInspector2OndemandApi>(ScanStatusInspector2OndemandApi);
