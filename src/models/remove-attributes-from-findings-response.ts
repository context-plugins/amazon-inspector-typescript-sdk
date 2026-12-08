import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedItemDetailsSchema, type FailedItemDetails } from "./failed-item-details.js";

export type RemoveAttributesFromFindingsResponse = {
  /**
   * Attributes details that cannot be described. An error code is provided for each failed item.
   */
  failedItems: Record<string, FailedItemDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeAttributesFromFindingsResponseSchema: Schema<RemoveAttributesFromFindingsResponse> =
  s.object<RemoveAttributesFromFindingsResponse>(
    {
      failedItems: s.record(
        s.string(),
        s.lazy(() => failedItemDetailsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
