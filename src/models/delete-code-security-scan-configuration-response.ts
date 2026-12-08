import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCodeSecurityScanConfigurationResponse = {
  /** The Amazon Resource Name (ARN) of the deleted scan configuration. */
  scanConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCodeSecurityScanConfigurationResponseSchema: Schema<DeleteCodeSecurityScanConfigurationResponse> =
  s.object<DeleteCodeSecurityScanConfigurationResponse>(
    {
      scanConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
