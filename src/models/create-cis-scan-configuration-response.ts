import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateCisScanConfigurationResponse = {
  /** The scan configuration ARN for the CIS scan configuration. */
  scanConfigurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createCisScanConfigurationResponseSchema: Schema<CreateCisScanConfigurationResponse> =
  s.object<CreateCisScanConfigurationResponse>(
    {
      scanConfigurationArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
