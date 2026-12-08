import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceTemporarilyUnavailableException = {
  /** Details of the exception error. */
  message: string;
  /** You can wait and then retry your request. */
  canRetry: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceTemporarilyUnavailableExceptionSchema: Schema<ServiceTemporarilyUnavailableException> =
  s.object<ServiceTemporarilyUnavailableException>(
    {
      message: s.string(),
      canRetry: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
