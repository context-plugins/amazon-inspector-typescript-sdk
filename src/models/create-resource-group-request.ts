import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceGroupTagSchema, type ResourceGroupTag } from "./resource-group-tag.js";

export type CreateResourceGroupRequest = {
  /**
   * A collection of keys and an array of possible values,
   * '[{"key":"key1","values":["Value1","Value2"]},{"key":"Key2","values":["Value3"]}]'. For
   * example,'[{"key":"Name","values":["TestEC2Instance"]}]'.
   */
  resourceGroupTags: ResourceGroupTag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createResourceGroupRequestSchema: Schema<CreateResourceGroupRequest> =
  s.object<CreateResourceGroupRequest>(
    {
      resourceGroupTags: s.array(s.lazy(() => resourceGroupTagSchema)),
    },
    { additionalProperties: s.json() },
  );
