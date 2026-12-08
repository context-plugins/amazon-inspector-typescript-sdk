import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedItemDetailsSchema, type FailedItemDetails } from "./failed-item-details.js";
import { resourceGroupSchema, type ResourceGroup } from "./resource-group.js";

export type DescribeResourceGroupsResponse = {
  /** Information about a resource group. */
  resourceGroups: ResourceGroup[];
  /**
   * Resource group details that cannot be described. An error code is provided for each failed
   * item.
   */
  failedItems: Record<string, FailedItemDetails>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeResourceGroupsResponseSchema: Schema<DescribeResourceGroupsResponse> =
  s.object<DescribeResourceGroupsResponse>(
    {
      resourceGroups: s.array(s.lazy(() => resourceGroupSchema)),
      failedItems: s.record(
        s.string(),
        s.lazy(() => failedItemDetailsSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
