import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInspector2FindingsApi = {
  InspectorServiceDescribeFindings: "InspectorService.DescribeFindings",
} as const;
export type XAmzTargetInspector2FindingsApi =
  | (typeof XAmzTargetInspector2FindingsApi)[keyof typeof XAmzTargetInspector2FindingsApi]
  | (string & {});

export const xAmzTargetInspector2FindingsApiSchema: EnumSchema<XAmzTargetInspector2FindingsApi> =
  s.enumOf<XAmzTargetInspector2FindingsApi>(XAmzTargetInspector2FindingsApi);
