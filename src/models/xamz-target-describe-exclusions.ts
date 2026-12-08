import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeExclusions = {
  InspectorServiceDescribeExclusions: "InspectorService.DescribeExclusions",
} as const;
export type XAmzTargetDescribeExclusions =
  | (typeof XAmzTargetDescribeExclusions)[keyof typeof XAmzTargetDescribeExclusions]
  | (string & {});

export const xAmzTargetDescribeExclusionsSchema: EnumSchema<XAmzTargetDescribeExclusions> =
  s.enumOf<XAmzTargetDescribeExclusions>(XAmzTargetDescribeExclusions);
