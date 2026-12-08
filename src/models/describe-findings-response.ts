import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedItemDetailsSchema, type FailedItemDetails } from "./failed-item-details.js";
import { inspectorFindingSchema, type InspectorFinding } from "./inspector-finding.js";

export type DescribeFindingsResponse = {
  /** Information about the finding. */
  findings: InspectorFinding[];
  /** Finding details that cannot be described. An error code is provided for each failed item. */
  failedItems: Record<string, FailedItemDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFindingsResponseSchema: Schema<DescribeFindingsResponse> =
  s.object<DescribeFindingsResponse>(
    {
      findings: s.array(s.lazy(() => inspectorFindingSchema)),
      failedItems: s.record(
        s.string(),
        s.lazy(() => failedItemDetailsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
