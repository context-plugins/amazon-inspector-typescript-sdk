import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetSetTagsForResource = {
  InspectorServiceSetTagsForResource: "InspectorService.SetTagsForResource",
} as const;
export type XAmzTargetSetTagsForResource =
  | (typeof XAmzTargetSetTagsForResource)[keyof typeof XAmzTargetSetTagsForResource]
  | (string & {});

export const xAmzTargetSetTagsForResourceSchema: EnumSchema<XAmzTargetSetTagsForResource> =
  s.enumOf<XAmzTargetSetTagsForResource>(XAmzTargetSetTagsForResource);
