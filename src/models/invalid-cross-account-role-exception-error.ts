import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  errorCodeRoledoesnotexistorinvalidtrustrelationshipSchema,
  type ErrorCodeRoledoesnotexistorinvalidtrustrelationship,
} from "./error-code-roledoesnotexistorinvalidtrustrelationship.js";

export type InvalidCrossAccountRoleExceptionError = {
  /** Details of the exception error. */
  message: string;
  /** Code that indicates the type of error that is generated. */
  errorCode: ErrorCodeRoledoesnotexistorinvalidtrustrelationship;
  /** You can immediately retry your request. */
  canRetry: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidCrossAccountRoleExceptionErrorSchema: Schema<InvalidCrossAccountRoleExceptionError> =
  s.object<InvalidCrossAccountRoleExceptionError>(
    {
      message: s.string(),
      errorCode: errorCodeRoledoesnotexistorinvalidtrustrelationshipSchema,
      canRetry: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
