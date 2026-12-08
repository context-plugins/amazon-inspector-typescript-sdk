import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeResourceGroups = {
  InspectorServiceDescribeResourceGroups: "InspectorService.DescribeResourceGroups",
} as const;
export type XAmzTargetDescribeResourceGroups =
  | (typeof XAmzTargetDescribeResourceGroups)[keyof typeof XAmzTargetDescribeResourceGroups]
  | (string & {});

export const xAmzTargetDescribeResourceGroupsSchema: EnumSchema<XAmzTargetDescribeResourceGroups> =
  s.enumOf<XAmzTargetDescribeResourceGroups>(XAmzTargetDescribeResourceGroups);
