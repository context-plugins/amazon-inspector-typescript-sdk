import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingDetailsError = {
  /** The finding ARN that returned an error. */
  findingArn: string;
  /** The error code. */
  errorCode: string;
  /** The error message. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingDetailsErrorSchema: Schema<FindingDetailsError> = s.object<FindingDetailsError>(
  {
    findingArn: s.string(),
    errorCode: s.string(),
    errorMessage: s.string(),
  },
  { additionalProperties: s.json() },
);
