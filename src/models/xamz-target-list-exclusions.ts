import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListExclusions = {
  InspectorServiceListExclusions: "InspectorService.ListExclusions",
} as const;
export type XAmzTargetListExclusions =
  | (typeof XAmzTargetListExclusions)[keyof typeof XAmzTargetListExclusions]
  | (string & {});

export const xAmzTargetListExclusionsSchema: EnumSchema<XAmzTargetListExclusions> =
  s.enumOf<XAmzTargetListExclusions>(XAmzTargetListExclusions);
