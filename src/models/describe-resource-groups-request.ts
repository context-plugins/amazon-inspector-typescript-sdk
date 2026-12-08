import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeResourceGroupsRequest = {
  /** The ARN that specifies the resource group that you want to describe. */
  resourceGroupArns: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeResourceGroupsRequestSchema: Schema<DescribeResourceGroupsRequest> =
  s.object<DescribeResourceGroupsRequest>(
    {
      resourceGroupArns: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
