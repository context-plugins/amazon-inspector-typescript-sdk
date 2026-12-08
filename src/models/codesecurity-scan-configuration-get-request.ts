import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodesecurityScanConfigurationGetRequest = {
  /** The Amazon Resource Name (ARN) of the scan configuration to retrieve. */
  scanConfigurationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityScanConfigurationGetRequestSchema: Schema<CodesecurityScanConfigurationGetRequest> =
  s.object<CodesecurityScanConfigurationGetRequest>(
    {
      scanConfigurationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
