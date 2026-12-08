import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetExclusionsPreview = {
  InspectorServiceGetExclusionsPreview: "InspectorService.GetExclusionsPreview",
} as const;
export type XAmzTargetGetExclusionsPreview =
  | (typeof XAmzTargetGetExclusionsPreview)[keyof typeof XAmzTargetGetExclusionsPreview]
  | (string & {});

export const xAmzTargetGetExclusionsPreviewSchema: EnumSchema<XAmzTargetGetExclusionsPreview> =
  s.enumOf<XAmzTargetGetExclusionsPreview>(XAmzTargetGetExclusionsPreview);
