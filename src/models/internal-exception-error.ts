import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternalExceptionError = {
  /** Details of the exception error. */
  message: string;
  /** You can immediately retry your request. */
  canRetry: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internalExceptionErrorSchema: Schema<InternalExceptionError> = s.object<InternalExceptionError>(
  {
    message: s.string(),
    canRetry: s.boolean(),
  },
  { additionalProperties: s.json() },
);
