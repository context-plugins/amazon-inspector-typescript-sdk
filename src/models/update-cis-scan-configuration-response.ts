import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateCisScanConfigurationResponse = {
  /** The CIS scan configuration ARN. */
  scanConfigurationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateCisScanConfigurationResponseSchema: Schema<UpdateCisScanConfigurationResponse> =
  s.object<UpdateCisScanConfigurationResponse>(
    {
      scanConfigurationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
