import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInspector2OperationsApi = {
  InspectorServicePreviewAgents: "InspectorService.PreviewAgents",
} as const;
export type XAmzTargetInspector2OperationsApi =
  | (typeof XAmzTargetInspector2OperationsApi)[keyof typeof XAmzTargetInspector2OperationsApi]
  | (string & {});

export const xAmzTargetInspector2OperationsApiSchema: EnumSchema<XAmzTargetInspector2OperationsApi> =
  s.enumOf<XAmzTargetInspector2OperationsApi>(XAmzTargetInspector2OperationsApi);
