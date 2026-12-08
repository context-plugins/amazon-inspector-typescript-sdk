import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CodesecurityScanConfigurationDeleteRequest = {
  /** The Amazon Resource Name (ARN) of the scan configuration to delete. */
  scanConfigurationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityScanConfigurationDeleteRequestSchema: Schema<CodesecurityScanConfigurationDeleteRequest> =
  s.object<CodesecurityScanConfigurationDeleteRequest>(
    {
      scanConfigurationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
