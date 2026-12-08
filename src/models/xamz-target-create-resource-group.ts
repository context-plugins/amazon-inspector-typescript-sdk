import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateResourceGroup = {
  InspectorServiceCreateResourceGroup: "InspectorService.CreateResourceGroup",
} as const;
export type XAmzTargetCreateResourceGroup =
  | (typeof XAmzTargetCreateResourceGroup)[keyof typeof XAmzTargetCreateResourceGroup]
  | (string & {});

export const xAmzTargetCreateResourceGroupSchema: EnumSchema<XAmzTargetCreateResourceGroup> =
  s.enumOf<XAmzTargetCreateResourceGroup>(XAmzTargetCreateResourceGroup);
