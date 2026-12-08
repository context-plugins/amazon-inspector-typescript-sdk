import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateResourceGroupResponse = {
  /** The ARN that specifies the resource group that is created. */
  resourceGroupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createResourceGroupResponseSchema: Schema<CreateResourceGroupResponse> =
  s.object<CreateResourceGroupResponse>(
    {
      resourceGroupArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
