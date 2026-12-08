import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeCrossAccountAccessRole = {
  InspectorServiceDescribeCrossAccountAccessRole: "InspectorService.DescribeCrossAccountAccessRole",
} as const;
export type XAmzTargetDescribeCrossAccountAccessRole =
  | (typeof XAmzTargetDescribeCrossAccountAccessRole)[keyof typeof XAmzTargetDescribeCrossAccountAccessRole]
  | (string & {});

export const xAmzTargetDescribeCrossAccountAccessRoleSchema: EnumSchema<XAmzTargetDescribeCrossAccountAccessRole> =
  s.enumOf<XAmzTargetDescribeCrossAccountAccessRole>(XAmzTargetDescribeCrossAccountAccessRole);
