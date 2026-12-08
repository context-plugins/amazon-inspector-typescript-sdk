import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceGroupTagSchema, type ResourceGroupTag } from "./resource-group-tag.js";

export type ResourceGroup = {
  /** The ARN of the resource group. */
  arn: string;
  /**
   * The tags (key and value pairs) of the resource group. This data type property is used in the
   * CreateResourceGroup action.
   */
  tags: ResourceGroupTag[];
  /** The time at which resource group is created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceGroupSchema: Schema<ResourceGroup> = s.object<ResourceGroup>(
  {
    arn: s.string(),
    tags: s.array(s.lazy(() => resourceGroupTagSchema)),
    createdAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
