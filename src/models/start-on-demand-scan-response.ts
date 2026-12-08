import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartOnDemandScanResponse = {
  /** The unique identifier assigned to the on-demand scan that was started. */
  scanId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startOnDemandScanResponseSchema: Schema<StartOnDemandScanResponse> =
  s.object<StartOnDemandScanResponse>(
    {
      scanId: s.string(),
    },
    { additionalProperties: s.json() },
  );
