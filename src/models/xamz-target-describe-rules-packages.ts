import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRulesPackages = {
  InspectorServiceDescribeRulesPackages: "InspectorService.DescribeRulesPackages",
} as const;
export type XAmzTargetDescribeRulesPackages =
  | (typeof XAmzTargetDescribeRulesPackages)[keyof typeof XAmzTargetDescribeRulesPackages]
  | (string & {});

export const xAmzTargetDescribeRulesPackagesSchema: EnumSchema<XAmzTargetDescribeRulesPackages> =
  s.enumOf<XAmzTargetDescribeRulesPackages>(XAmzTargetDescribeRulesPackages);
