import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateExclusionsPreview = {
  InspectorServiceCreateExclusionsPreview: "InspectorService.CreateExclusionsPreview",
} as const;
export type XAmzTargetCreateExclusionsPreview =
  | (typeof XAmzTargetCreateExclusionsPreview)[keyof typeof XAmzTargetCreateExclusionsPreview]
  | (string & {});

export const xAmzTargetCreateExclusionsPreviewSchema: EnumSchema<XAmzTargetCreateExclusionsPreview> =
  s.enumOf<XAmzTargetCreateExclusionsPreview>(XAmzTargetCreateExclusionsPreview);
