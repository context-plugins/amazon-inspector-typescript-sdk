import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetInspector2TagsApi = {
  InspectorServiceListTagsForResource: "InspectorService.ListTagsForResource",
} as const;
export type XAmzTargetInspector2TagsApi =
  | (typeof XAmzTargetInspector2TagsApi)[keyof typeof XAmzTargetInspector2TagsApi]
  | (string & {});

export const xAmzTargetInspector2TagsApiSchema: EnumSchema<XAmzTargetInspector2TagsApi> =
  s.enumOf<XAmzTargetInspector2TagsApi>(XAmzTargetInspector2TagsApi);
