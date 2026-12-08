import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAddAttributesToFindings = {
  InspectorServiceAddAttributesToFindings: "InspectorService.AddAttributesToFindings",
} as const;
export type XAmzTargetAddAttributesToFindings =
  | (typeof XAmzTargetAddAttributesToFindings)[keyof typeof XAmzTargetAddAttributesToFindings]
  | (string & {});

export const xAmzTargetAddAttributesToFindingsSchema: EnumSchema<XAmzTargetAddAttributesToFindings> =
  s.enumOf<XAmzTargetAddAttributesToFindings>(XAmzTargetAddAttributesToFindings);
