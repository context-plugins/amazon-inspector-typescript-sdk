import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCisScanConfigurationResponse = {
  /** The ARN of the CIS scan configuration. */
  scanConfigurationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCisScanConfigurationResponseSchema: Schema<DeleteCisScanConfigurationResponse> =
  s.object<DeleteCisScanConfigurationResponse>(
    {
      scanConfigurationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
