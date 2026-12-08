import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status code of a failed item. */
export const FailureCode = {
  InvalidArn: "INVALID_ARN",
  DuplicateArn: "DUPLICATE_ARN",
  ItemDoesNotExist: "ITEM_DOES_NOT_EXIST",
  AccessDenied: "ACCESS_DENIED",
  LimitExceeded: "LIMIT_EXCEEDED",
  InternalError: "INTERNAL_ERROR",
} as const;
export type FailureCode = (typeof FailureCode)[keyof typeof FailureCode] | (string & {});

export const failureCodeSchema: EnumSchema<FailureCode> = s.enumOf<FailureCode>(FailureCode);
