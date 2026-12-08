import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type InspectorScanInternalServerExceptionError = {
  message: string;
  /** The reason for the validation failure. */
  reason: Reason;
  /** The number of seconds to wait before retrying the request. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inspectorScanInternalServerExceptionErrorSchema: Schema<InspectorScanInternalServerExceptionError> =
  s.object<InspectorScanInternalServerExceptionError>(
    {
      message: s.string(),
      reason: reasonSchema,
      retryAfterSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
