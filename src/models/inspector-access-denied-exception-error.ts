import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";

export type InspectorAccessDeniedExceptionError = {
  /** Details of the exception error. */
  message: string;
  /** Code that indicates the type of error that is generated. */
  errorCode: ErrorCode;
  /** You can immediately retry your request. */
  canRetry: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inspectorAccessDeniedExceptionErrorSchema: Schema<InspectorAccessDeniedExceptionError> =
  s.object<InspectorAccessDeniedExceptionError>(
    {
      message: s.string(),
      errorCode: errorCodeSchema,
      canRetry: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
