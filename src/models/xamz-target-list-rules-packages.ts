import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListRulesPackages = {
  InspectorServiceListRulesPackages: "InspectorService.ListRulesPackages",
} as const;
export type XAmzTargetListRulesPackages =
  | (typeof XAmzTargetListRulesPackages)[keyof typeof XAmzTargetListRulesPackages]
  | (string & {});

export const xAmzTargetListRulesPackagesSchema: EnumSchema<XAmzTargetListRulesPackages> =
  s.enumOf<XAmzTargetListRulesPackages>(XAmzTargetListRulesPackages);
