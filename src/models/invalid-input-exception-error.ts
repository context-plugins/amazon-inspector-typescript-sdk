import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeInvalidassessmenttargetarnSchema,
  type ErrorCodeInvalidassessmenttargetarn,
} from "./error-code-invalidassessmenttargetarn.js";

export type InvalidInputExceptionError = {
  /** Details of the exception error. */
  message: string;
  /** Code that indicates the type of error that is generated. */
  errorCode: ErrorCodeInvalidassessmenttargetarn;
  /** You can immediately retry your request. */
  canRetry: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidInputExceptionErrorSchema: Schema<InvalidInputExceptionError> =
  s.object<InvalidInputExceptionError>(
    {
      message: s.string(),
      errorCode: errorCodeInvalidassessmenttargetarnSchema,
      canRetry: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
