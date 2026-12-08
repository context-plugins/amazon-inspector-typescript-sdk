import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveAttributesFromFindings = {
  InspectorServiceRemoveAttributesFromFindings: "InspectorService.RemoveAttributesFromFindings",
} as const;
export type XAmzTargetRemoveAttributesFromFindings =
  | (typeof XAmzTargetRemoveAttributesFromFindings)[keyof typeof XAmzTargetRemoveAttributesFromFindings]
  | (string & {});

export const xAmzTargetRemoveAttributesFromFindingsSchema: EnumSchema<XAmzTargetRemoveAttributesFromFindings> =
  s.enumOf<XAmzTargetRemoveAttributesFromFindings>(XAmzTargetRemoveAttributesFromFindings);
