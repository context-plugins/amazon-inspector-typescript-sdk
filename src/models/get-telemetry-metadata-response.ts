import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { telemetryMetadataSchema, type TelemetryMetadata } from "./telemetry-metadata.js";

export type GetTelemetryMetadataResponse = {
  /** Telemetry details. */
  telemetryMetadata: TelemetryMetadata[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTelemetryMetadataResponseSchema: Schema<GetTelemetryMetadataResponse> =
  s.object<GetTelemetryMetadataResponse>(
    {
      telemetryMetadata: s.array(s.lazy(() => telemetryMetadataSchema)),
    },
    { additionalProperties: s.json() },
  );
