import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListFindings = {
  InspectorServiceListFindings: "InspectorService.ListFindings",
} as const;
export type XAmzTargetListFindings =
  | (typeof XAmzTargetListFindings)[keyof typeof XAmzTargetListFindings]
  | (string & {});

export const xAmzTargetListFindingsSchema: EnumSchema<XAmzTargetListFindings> =
  s.enumOf<XAmzTargetListFindings>(XAmzTargetListFindings);
