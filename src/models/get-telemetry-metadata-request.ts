import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTelemetryMetadataRequest = {
  /**
   * The ARN that specifies the assessment run that has the telemetry data that you want to obtain.
   */
  assessmentRunArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTelemetryMetadataRequestSchema: Schema<GetTelemetryMetadataRequest> =
  s.object<GetTelemetryMetadataRequest>(
    {
      assessmentRunArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
