import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTelemetryMetadata = {
  InspectorServiceGetTelemetryMetadata: "InspectorService.GetTelemetryMetadata",
} as const;
export type XAmzTargetGetTelemetryMetadata =
  | (typeof XAmzTargetGetTelemetryMetadata)[keyof typeof XAmzTargetGetTelemetryMetadata]
  | (string & {});

export const xAmzTargetGetTelemetryMetadataSchema: EnumSchema<XAmzTargetGetTelemetryMetadata> =
  s.enumOf<XAmzTargetGetTelemetryMetadata>(XAmzTargetGetTelemetryMetadata);
