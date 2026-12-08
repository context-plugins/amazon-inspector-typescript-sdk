import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureCodeSchema, type FailureCode } from "./failure-code.js";

export type FailedItemDetails = {
  /** The status code of a failed item. */
  failureCode: FailureCode;
  /**
   * Indicates whether you can immediately retry a request for this item for a specified resource.
   */
  retryable: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedItemDetailsSchema: Schema<FailedItemDetails> = s.object<FailedItemDetails>(
  {
    failureCode: failureCodeSchema,
    retryable: s.boolean(),
  },
  { additionalProperties: s.json() },
);
