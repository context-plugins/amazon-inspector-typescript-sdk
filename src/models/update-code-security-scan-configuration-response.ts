import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCodeSecurityScanConfigurationResponse = {
  /** The Amazon Resource Name (ARN) of the updated scan configuration. */
  scanConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCodeSecurityScanConfigurationResponseSchema: Schema<UpdateCodeSecurityScanConfigurationResponse> =
  s.object<UpdateCodeSecurityScanConfigurationResponse>(
    {
      scanConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
