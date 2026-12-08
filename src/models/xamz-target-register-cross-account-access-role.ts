import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterCrossAccountAccessRole = {
  InspectorServiceRegisterCrossAccountAccessRole: "InspectorService.RegisterCrossAccountAccessRole",
} as const;
export type XAmzTargetRegisterCrossAccountAccessRole =
  | (typeof XAmzTargetRegisterCrossAccountAccessRole)[keyof typeof XAmzTargetRegisterCrossAccountAccessRole]
  | (string & {});

export const xAmzTargetRegisterCrossAccountAccessRoleSchema: EnumSchema<XAmzTargetRegisterCrossAccountAccessRole> =
  s.enumOf<XAmzTargetRegisterCrossAccountAccessRole>(XAmzTargetRegisterCrossAccountAccessRole);
