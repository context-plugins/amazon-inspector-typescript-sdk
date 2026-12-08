import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exclusionSchema, type Exclusion } from "./exclusion.js";
import { failedItemDetailsSchema, type FailedItemDetails } from "./failed-item-details.js";

export type DescribeExclusionsResponse = {
  /** Information about the exclusions. */
  exclusions: Record<string, Exclusion>;
  /** Exclusion details that cannot be described. An error code is provided for each failed item. */
  failedItems: Record<string, FailedItemDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExclusionsResponseSchema: Schema<DescribeExclusionsResponse> =
  s.object<DescribeExclusionsResponse>(
    {
      exclusions: s.record(
        s.string(),
        s.lazy(() => exclusionSchema),
      ),
      failedItems: s.record(
        s.string(),
        s.lazy(() => failedItemDetailsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
